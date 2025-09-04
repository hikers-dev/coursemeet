package com.oru.cosmit.integration;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.oru.cosmit.auth.dto.AuthResponseDto;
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
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * 사용자 워크플로우 통합 테스트
 * 회원가입부터 게시글 작성까지의 전체 플로우를 테스트합니다.
 */
@SpringBootTest
@AutoConfigureWebMvc
@ActiveProfiles("test")
@Transactional
class UserWorkflowIntegrationTest {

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
        kakaoUserInfo = KakaoUserInfo.of("integration@test.com");

        signUpDto = new KakaoSignUpRequestDto();
        signUpDto.setEmail("integration@test.com");
        signUpDto.setName("통합테스트유저");
        signUpDto.setPhoneNumber("010-1234-5678");
        signUpDto.setBirth(LocalDate.now().minusYears(25));
        signUpDto.setAge(25);
        signUpDto.setHeight(170.0);
        signUpDto.setWeight(65.0);
        signUpDto.setGender("남성");

        loginDto = new KakaoLoginRequestDto();
        loginDto.setEmail("integration@test.com");

        createPostDto = new CreateActivityWithPostRequestDto();
        createPostDto.setTitle("통합 테스트 게시글");
        createPostDto.setContent("통합 테스트 내용");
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
    @DisplayName("전체 사용자 워크플로우 - 회원가입부터 게시글 작성까지")
    void 전체사용자워크플로우() throws Exception {
        // 1단계: 카카오 기본 정보 저장
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(kakaoUserInfo)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        // 2단계: 회원가입 완료
        MvcResult signUpResult = mockMvc.perform(post("/api/auth/kakao/signup")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(signUpDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.accessToken").exists())
                .andExpect(jsonPath("$.data.refreshToken").exists())
                .andReturn();

        // 토큰 추출
        String responseBody = signUpResult.getResponse().getContentAsString();
        AuthResponseDto authResponse = objectMapper.readValue(responseBody, AuthResponseDto.class);
        String accessToken = authResponse.getAccessToken();

        assertThat(accessToken).isNotNull();
        assertThat(accessToken).isNotEmpty();

        // 3단계: 게시글 작성 (인증된 사용자)
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .header("Authorization", "Bearer " + accessToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createPostDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").value("운동기록 + 게시글 저장 완료"));

        // 4단계: 게시글 목록 조회
        mockMvc.perform(get("/api/posts")
                        .param("page", "0"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content").isArray());

        // 5단계: 로그아웃
        mockMvc.perform(post("/api/auth/logout")
                        .with(csrf())
                        .header("Authorization", "Bearer " + accessToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    @DisplayName("로그인 후 게시글 작성 워크플로우")
    void 로그인후게시글작성워크플로우() throws Exception {
        // 1단계: 회원가입 (기존 사용자 가정)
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

        // 2단계: 로그인
        MvcResult loginResult = mockMvc.perform(post("/api/auth/kakao/login")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andReturn();

        // 토큰 추출
        String responseBody = loginResult.getResponse().getContentAsString();
        AuthResponseDto authResponse = objectMapper.readValue(responseBody, AuthResponseDto.class);
        String accessToken = authResponse.getAccessToken();

        // 3단계: 게시글 작성
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .header("Authorization", "Bearer " + accessToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createPostDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        // 4단계: 사용자별 게시글 조회
        mockMvc.perform(get("/api/posts/user/1")
                        .param("page", "0"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }

    @Test
    @DisplayName("토큰 갱신 워크플로우")
    void 토큰갱신워크플로우() throws Exception {
        // 1단계: 회원가입
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(kakaoUserInfo)))
                .andExpect(status().isOk());

        MvcResult signUpResult = mockMvc.perform(post("/api/auth/kakao/signup")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(signUpDto)))
                .andExpect(status().isOk())
                .andReturn();

        // 토큰 추출
        String responseBody = signUpResult.getResponse().getContentAsString();
        AuthResponseDto authResponse = objectMapper.readValue(responseBody, AuthResponseDto.class);
        String refreshToken = authResponse.getRefreshToken();

        // 2단계: 토큰 갱신
        mockMvc.perform(post("/api/auth/refresh")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"refreshToken\":\"" + refreshToken + "\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.accessToken").exists())
                .andExpect(jsonPath("$.data.refreshToken").exists());
    }

    @Test
    @DisplayName("인증되지 않은 사용자의 게시글 작성 시도 - 실패")
    void 인증되지않은사용자_게시글작성실패() throws Exception {
        // 인증 없이 게시글 작성 시도
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createPostDto)))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("잘못된 토큰으로 게시글 작성 시도 - 실패")
    void 잘못된토큰_게시글작성실패() throws Exception {
        // 잘못된 토큰으로 게시글 작성 시도
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .header("Authorization", "Bearer invalid-token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createPostDto)))
                .andExpect(status().isUnauthorized());
    }
}
