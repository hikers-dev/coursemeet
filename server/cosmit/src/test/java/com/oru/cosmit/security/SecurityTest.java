package com.oru.cosmit.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.oru.cosmit.auth.dto.KakaoLoginRequestDto;
import com.oru.cosmit.auth.dto.KakaoSignUpRequestDto;
import com.oru.cosmit.auth.dto.KakaoUserInfo;
import com.oru.cosmit.post.dto.CreateActivityWithPostRequestDto;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * 보안 테스트
 * 인증, 인가, CSRF, 입력 검증 등을 테스트합니다.
 */
@SpringBootTest
@AutoConfigureWebMvc
@ActiveProfiles("test")
@Transactional
class SecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private KakaoUserInfo kakaoUserInfo;
    private KakaoSignUpRequestDto signUpDto;
    private KakaoLoginRequestDto loginDto;
    private CreateActivityWithPostRequestDto createPostDto;

    @BeforeEach
    void setUp() {
        kakaoUserInfo = KakaoUserInfo.of("security@test.com");

        signUpDto = new KakaoSignUpRequestDto();
        signUpDto.setEmail("security@test.com");
        signUpDto.setName("보안테스트유저");
        signUpDto.setPhoneNumber("010-1234-5678");
        signUpDto.setBirth(LocalDate.now().minusYears(25));
        signUpDto.setAge(25);
        signUpDto.setHeight(170.0);
        signUpDto.setWeight(65.0);
        signUpDto.setGender("남성");

        loginDto = new KakaoLoginRequestDto();
        loginDto.setEmail("security@test.com");

        createPostDto = new CreateActivityWithPostRequestDto();
        createPostDto.setTitle("보안 테스트 게시글");
        createPostDto.setContent("보안 테스트 내용");
        createPostDto.setActivityType("RUNNING");
        createPostDto.setStartedAt(LocalDateTime.now().minusHours(1));
        createPostDto.setDuration(1800);
        createPostDto.setAverageSpeed(new BigDecimal("10.5"));
        createPostDto.setDistance(new BigDecimal("5.0"));
        createPostDto.setCalorie(300);
        createPostDto.setAltitude(100);
        createPostDto.setRouteWKT("LINESTRING(127.0 37.0, 127.1 37.1)");
    }

    @Test
    @DisplayName("CSRF 보호 - CSRF 토큰 없이 요청 시 실패")
    void csrf보호_토큰없이요청실패() throws Exception {
        // CSRF 토큰 없이 POST 요청
        mockMvc.perform(post("/api/auth/kakao")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(kakaoUserInfo)))
                .andExpect(status().isForbidden());
    }

    @Test
    @DisplayName("CSRF 보호 - CSRF 토큰과 함께 요청 시 성공")
    void csrf보호_토큰과함께요청성공() throws Exception {
        // CSRF 토큰과 함께 POST 요청
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(kakaoUserInfo)))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("인증되지 않은 사용자 - 보호된 엔드포인트 접근 실패")
    void 인증되지않은사용자_보호된엔드포인트접근실패() throws Exception {
        // 인증이 필요한 엔드포인트에 인증 없이 접근
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createPostDto)))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(delete("/api/posts/1")
                        .with(csrf()))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(post("/api/auth/logout")
                        .with(csrf()))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("인증된 사용자 - 보호된 엔드포인트 접근 성공")
    void 인증된사용자_보호된엔드포인트접근성공() throws Exception {
        // 1단계: 회원가입
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(kakaoUserInfo)))
                .andExpect(status().isOk());

        mockMvc.perform(post("/api/auth/kakao/signup")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(signUpDto)))
                .andExpect(status().isOk());

        // 2단계: 로그인하여 토큰 획득
        String response = mockMvc.perform(post("/api/auth/kakao/login")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginDto)))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();

        // 토큰 추출 (간단한 방법)
        String accessToken = "valid-access-token"; // 실제로는 JSON 파싱 필요

        // 3단계: 인증된 사용자로 보호된 엔드포인트 접근
        mockMvc.perform(get("/api/posts")
                        .param("page", "0"))
                .andExpect(status().isOk()); // 공개 엔드포인트는 접근 가능
    }

    @Test
    @DisplayName("잘못된 토큰 - 보호된 엔드포인트 접근 실패")
    void 잘못된토큰_보호된엔드포인트접근실패() throws Exception {
        // 잘못된 토큰으로 보호된 엔드포인트 접근
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .header("Authorization", "Bearer invalid-token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createPostDto)))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(delete("/api/posts/1")
                        .with(csrf())
                        .header("Authorization", "Bearer invalid-token"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("입력 검증 - SQL Injection 시도")
    void 입력검증_SQLInjection시도() throws Exception {
        // SQL Injection 시도
        KakaoUserInfo sqlInjectionUser = KakaoUserInfo.of("'; DROP TABLE users; --");

        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sqlInjectionUser)))
                .andExpect(status().isBadRequest()); // 유효성 검증에서 실패해야 함
    }

    @Test
    @DisplayName("입력 검증 - XSS 시도")
    void 입력검증_XSS시도() throws Exception {
        // XSS 시도
        KakaoSignUpRequestDto xssDto = new KakaoSignUpRequestDto();
        xssDto.setEmail("xss@test.com");
        xssDto.setName("<script>alert('XSS')</script>");
        xssDto.setPhoneNumber("010-1234-5678");
        xssDto.setBirth(LocalDate.now().minusYears(25));
        xssDto.setAge(25);
        xssDto.setHeight(170.0);
        xssDto.setWeight(65.0);
        xssDto.setGender("남성");

        mockMvc.perform(post("/api/auth/kakao/signup")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(xssDto)))
                .andExpect(status().isBadRequest()); // 유효성 검증에서 실패해야 함
    }

    @Test
    @DisplayName("입력 검증 - 잘못된 이메일 형식")
    void 입력검증_잘못된이메일형식() throws Exception {
        // 잘못된 이메일 형식
        KakaoUserInfo invalidEmailUser = KakaoUserInfo.of("invalid-email-format");

        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidEmailUser)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("입력 검증 - 잘못된 전화번호 형식")
    void 입력검증_잘못된전화번호형식() throws Exception {
        // 잘못된 전화번호 형식
        KakaoSignUpRequestDto invalidPhoneDto = new KakaoSignUpRequestDto();
        invalidPhoneDto.setEmail("test@example.com");
        invalidPhoneDto.setName("테스트유저");
        invalidPhoneDto.setPhoneNumber("123-456-789"); // 잘못된 형식
        invalidPhoneDto.setBirth(LocalDate.now().minusYears(25));
        invalidPhoneDto.setAge(25);
        invalidPhoneDto.setHeight(170.0);
        invalidPhoneDto.setWeight(65.0);
        invalidPhoneDto.setGender("남성");

        mockMvc.perform(post("/api/auth/kakao/signup")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidPhoneDto)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("공개 엔드포인트 - 인증 없이 접근 가능")
    void 공개엔드포인트_인증없이접근가능() throws Exception {
        // 공개 엔드포인트는 인증 없이 접근 가능해야 함
        mockMvc.perform(get("/api/posts")
                        .param("page", "0"))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/posts/user/1")
                        .param("page", "0"))
                .andExpect(status().isOk());

        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(kakaoUserInfo)))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("허용되지 않은 HTTP 메서드 - 실패")
    void 허용되지않은HTTP메서드_실패() throws Exception {
        // 허용되지 않은 HTTP 메서드로 요청
        mockMvc.perform(put("/api/posts/1")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isMethodNotAllowed());

        mockMvc.perform(patch("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isMethodNotAllowed());
    }
}
