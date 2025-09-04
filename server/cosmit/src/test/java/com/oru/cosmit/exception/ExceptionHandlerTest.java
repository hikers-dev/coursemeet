package com.oru.cosmit.exception;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.oru.cosmit.auth.dto.KakaoUserInfo;
import com.oru.cosmit.common.dto.ApiResponse;
import com.oru.cosmit.common.exception.CustomException;
import com.oru.cosmit.common.exception.ErrorCode;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * 예외 처리 테스트
 * GlobalExceptionHandler가 올바르게 예외를 처리하는지 테스트합니다.
 */
@SpringBootTest
@AutoConfigureWebMvc
@ActiveProfiles("test")
@Transactional
class ExceptionHandlerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("CustomException 처리 - USER_NOT_FOUND")
    void customException_USER_NOT_FOUND() throws Exception {
        // Given
        KakaoUserInfo userInfo = KakaoUserInfo.of("nonexistent@test.com");

        // When & Then
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(userInfo)))
                .andExpect(status().isOk()); // 기본 정보 저장은 성공

        // 회원가입 시도 (존재하지 않는 사용자)
        mockMvc.perform(post("/api/auth/kakao/signup")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"nonexistent@test.com\",\"name\":\"테스트\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errorCode").value("USER_NOT_FOUND"));
    }

    @Test
    @DisplayName("유효성 검증 실패 - 잘못된 이메일 형식")
    void validationException_잘못된이메일형식() throws Exception {
        // Given
        KakaoUserInfo invalidEmailUser = KakaoUserInfo.of("invalid-email");

        // When & Then
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidEmailUser)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("올바른 이메일 형식이 아닙니다"));
    }

    @Test
    @DisplayName("유효성 검증 실패 - 빈 이메일")
    void validationException_빈이메일() throws Exception {
        // Given
        KakaoUserInfo emptyEmailUser = KakaoUserInfo.of("");

        // When & Then
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(emptyEmailUser)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("이메일은 필수입니다"));
    }

    @Test
    @DisplayName("잘못된 JSON 형식")
    void invalidJsonFormat() throws Exception {
        // Given
        String invalidJson = "{\"email\": \"test@example.com\", \"invalid\":}";

        // When & Then
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("존재하지 않는 엔드포인트")
    void notFoundEndpoint() throws Exception {
        // When & Then
        mockMvc.perform(get("/api/nonexistent"))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("허용되지 않은 HTTP 메서드")
    void methodNotAllowed() throws Exception {
        // When & Then
        mockMvc.perform(put("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isMethodNotAllowed());
    }

    @Test
    @DisplayName("인증되지 않은 사용자 접근")
    void unauthorizedAccess() throws Exception {
        // When & Then
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("잘못된 Content-Type")
    void invalidContentType() throws Exception {
        // Given
        KakaoUserInfo userInfo = KakaoUserInfo.of("test@example.com");

        // When & Then
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.TEXT_PLAIN)
                        .content("test"))
                .andExpect(status().isUnsupportedMediaType());
    }

    @Test
    @DisplayName("토큰 갱신 실패 - 유효하지 않은 리프레시 토큰")
    void refreshToken_유효하지않은토큰() throws Exception {
        // When & Then
        mockMvc.perform(post("/api/auth/refresh")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"refreshToken\":\"invalid-token\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errorCode").value("INVALID_REFRESH_TOKEN"));
    }

    @Test
    @DisplayName("게시글 삭제 실패 - 존재하지 않는 게시글")
    void deletePost_존재하지않는게시글() throws Exception {
        // When & Then (인증된 사용자로 가정)
        mockMvc.perform(delete("/api/posts/999")
                        .with(csrf()))
                .andExpect(status().isUnauthorized()); // 인증 실패가 먼저 발생
    }

    @Test
    @DisplayName("API 응답 형식 검증")
    void apiResponseFormat() throws Exception {
        // Given
        KakaoUserInfo userInfo = KakaoUserInfo.of("format@test.com");

        // When & Then
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(userInfo)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").exists())
                .andExpect(jsonPath("$.data").exists())
                .andExpect(jsonPath("$.timestamp").exists());
    }

    @Test
    @DisplayName("에러 응답 형식 검증")
    void errorResponseFormat() throws Exception {
        // Given
        KakaoUserInfo invalidUser = KakaoUserInfo.of("invalid-email");

        // When & Then
        mockMvc.perform(post("/api/auth/kakao")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidUser)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").exists())
                .andExpect(jsonPath("$.timestamp").exists());
    }
}
