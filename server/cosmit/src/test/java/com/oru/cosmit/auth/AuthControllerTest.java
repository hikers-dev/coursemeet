package com.oru.cosmit.auth;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.oru.cosmit.auth.dto.AuthResponseDto;
import com.oru.cosmit.auth.dto.KakaoLoginRequestDto;
import com.oru.cosmit.auth.dto.KakaoSignUpRequestDto;
import com.oru.cosmit.auth.dto.KakaoUserInfo;
import com.oru.cosmit.auth.dto.RefreshRequestDto;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.enums.Role;
import com.oru.cosmit.auth.service.AuthService;
import com.oru.cosmit.common.exception.CustomException;
import com.oru.cosmit.common.exception.ErrorCode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.time.LocalDateTime;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AuthController.class)
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AuthService authService;

    @Autowired
    private ObjectMapper objectMapper;

    private KakaoUserInfo kakaoUserInfo;
    private KakaoSignUpRequestDto signUpDto;
    private KakaoLoginRequestDto loginDto;
    private RefreshRequestDto refreshDto;
    private AuthResponseDto authResponseDto;

    @BeforeEach
    void setUp() {
        kakaoUserInfo = KakaoUserInfo.of("test@example.com");

        signUpDto = new KakaoSignUpRequestDto();
        signUpDto.setEmail("test@example.com");
        signUpDto.setName("테스트유저");
        signUpDto.setPhoneNumber("010-1234-5678");
        signUpDto.setBirth(LocalDate.now().minusYears(25));
        signUpDto.setAge(25);
        signUpDto.setHeight(170.0);
        signUpDto.setWeight(65.0);
        signUpDto.setGender("남성");

        loginDto = new KakaoLoginRequestDto();
        loginDto.setEmail("test@example.com");

        refreshDto = new RefreshRequestDto();
        refreshDto.setRefreshToken("valid-refresh-token");

        authResponseDto = new AuthResponseDto();
        authResponseDto.setAccessToken("access-token");
        authResponseDto.setRefreshToken("refresh-token");
    }

    @Test
    @DisplayName("카카오 로그인 1단계 - 성공")
    void kakaoStepOne_성공() throws Exception {
        // Given
        doNothing().when(authService).handleKakaoUser(any(KakaoUserInfo.class));

        // When & Then
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(kakaoUserInfo)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").value("카카오 기본 정보 저장 완료. 추가 정보를 입력해주세요."));

        verify(authService, times(1)).handleKakaoUser(any(KakaoUserInfo.class));
    }

    @Test
    @DisplayName("카카오 로그인 1단계 - 유효성 검증 실패")
    void kakaoStepOne_유효성검증실패() throws Exception {
        // Given
        KakaoUserInfo invalidUserInfo = KakaoUserInfo.of("invalid-email");

        // When & Then
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidUserInfo)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("카카오 회원가입 완료 - 성공")
    void kakaoStepTwo_성공() throws Exception {
        // Given
        when(authService.completeSignup(any(KakaoSignUpRequestDto.class)))
                .thenReturn(authResponseDto);

        // When & Then
        mockMvc.perform(post("/api/auth/kakao/signup")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(signUpDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.accessToken").value("access-token"))
                .andExpect(jsonPath("$.data.refreshToken").value("refresh-token"))
                .andExpect(jsonPath("$.message").value("회원가입이 완료되었습니다."));

        verify(authService, times(1)).completeSignup(any(KakaoSignUpRequestDto.class));
    }

    @Test
    @DisplayName("카카오 회원가입 완료 - 존재하지 않는 사용자")
    void kakaoStepTwo_존재하지않는사용자() throws Exception {
        // Given
        when(authService.completeSignup(any(KakaoSignUpRequestDto.class)))
                .thenThrow(new CustomException(ErrorCode.USER_NOT_FOUND));

        // When & Then
        mockMvc.perform(post("/api/auth/kakao/signup")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(signUpDto)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errorCode").value("USER_NOT_FOUND"));

        verify(authService, times(1)).completeSignup(any(KakaoSignUpRequestDto.class));
    }

    @Test
    @DisplayName("카카오 로그인 - 성공")
    void kakaoLogin_성공() throws Exception {
        // Given
        when(authService.login(any(KakaoLoginRequestDto.class)))
                .thenReturn(authResponseDto);

        // When & Then
        mockMvc.perform(post("/api/auth/kakao/login")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.accessToken").value("access-token"))
                .andExpect(jsonPath("$.data.refreshToken").value("refresh-token"))
                .andExpect(jsonPath("$.message").value("로그인이 완료되었습니다."));

        verify(authService, times(1)).login(any(KakaoLoginRequestDto.class));
    }

    @Test
    @DisplayName("토큰 갱신 - 성공")
    void refreshToken_성공() throws Exception {
        // Given
        when(authService.refreshToken(any(String.class)))
                .thenReturn(authResponseDto);

        // When & Then
        mockMvc.perform(post("/api/auth/refresh")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(refreshDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.accessToken").value("access-token"))
                .andExpect(jsonPath("$.data.refreshToken").value("refresh-token"))
                .andExpect(jsonPath("$.message").value("토큰이 갱신되었습니다."));

        verify(authService, times(1)).refreshToken("valid-refresh-token");
    }

    @Test
    @DisplayName("토큰 갱신 - 유효하지 않은 토큰")
    void refreshToken_유효하지않은토큰() throws Exception {
        // Given
        when(authService.refreshToken(any(String.class)))
                .thenThrow(new CustomException(ErrorCode.INVALID_REFRESH_TOKEN));

        // When & Then
        mockMvc.perform(post("/api/auth/refresh")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(refreshDto)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errorCode").value("INVALID_REFRESH_TOKEN"));

        verify(authService, times(1)).refreshToken("valid-refresh-token");
    }

    @Test
    @DisplayName("로그아웃 - 성공")
    @WithMockUser(username = "test@example.com", roles = "USER")
    void logout_성공() throws Exception {
        // Given
        doNothing().when(authService).logout(any(UserEntity.class));

        // When & Then
        mockMvc.perform(post("/api/auth/logout")
                        .with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").value("로그아웃 성공"));

        verify(authService, times(1)).logout(any(UserEntity.class));
    }

    @Test
    @DisplayName("회원 탈퇴 - 성공")
    @WithMockUser(username = "test@example.com", roles = "USER")
    void withdrawUser_성공() throws Exception {
        // Given
        doNothing().when(authService).withdrawUser(any(UserEntity.class));

        // When & Then
        mockMvc.perform(delete("/api/auth/withdraw")
                        .with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").value("회원 탈퇴가 완료되었습니다."));

        verify(authService, times(1)).withdrawUser(any(UserEntity.class));
    }

    @Test
    @DisplayName("인증되지 않은 사용자 접근 - 실패")
    void 인증되지않은사용자_접근실패() throws Exception {
        // When & Then
        mockMvc.perform(post("/api/auth/logout")
                        .with(csrf()))
                .andExpect(status().isUnauthorized());
    }
}
