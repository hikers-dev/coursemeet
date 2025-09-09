package com.oru.cosmit.auth.service;

import com.oru.cosmit.auth.dto.AuthResponseDto;
import com.oru.cosmit.auth.dto.KakaoLoginRequestDto;
import com.oru.cosmit.auth.dto.KakaoSignUpRequestDto;
import com.oru.cosmit.auth.dto.RefreshRequestDto;
import com.oru.cosmit.auth.entity.RefreshToken;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.enums.Role;
import com.oru.cosmit.auth.repository.RefreshTokenRepository;
import com.oru.cosmit.auth.repository.UserRepository;
import com.oru.cosmit.common.exception.CustomException;
import com.oru.cosmit.common.exception.ErrorCode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private RefreshTokenRepository refreshTokenRepository;

    @InjectMocks
    private AuthService authService;

    private UserEntity testUser;
    private KakaoSignUpRequestDto signUpDto;
    private KakaoLoginRequestDto loginDto;

    @BeforeEach
    void setUp() {
        testUser = UserEntity.builder()
                .id(1L)
                .email("test@example.com")
                .name("테스트유저")
                .role(Role.USER)
                .isDeleted(false)
                .agreedTermsAt(LocalDateTime.now())
                .agreedPrivacyAt(LocalDateTime.now())
                .agreedMarketingAt(LocalDateTime.now())
                .createdAt(LocalDateTime.now())
                .build();

        signUpDto = new KakaoSignUpRequestDto();
        signUpDto.setEmail("test@example.com");
        signUpDto.setName("테스트유저");
        signUpDto.setBirth(LocalDateTime.now().toLocalDate().minusYears(30));
        signUpDto.setAge(30);
        signUpDto.setHeight(170.0);
        signUpDto.setWeight(65.0);
        signUpDto.setGender("남성");

        loginDto = new KakaoLoginRequestDto();
        loginDto.setEmail("test@example.com");
    }

    @Test
    @DisplayName("회원가입 완료 - 성공")
    void completeSignup_성공() {
        // Given
        when(userRepository.findByEmailAndIsDeletedFalse("test@example.com"))
                .thenReturn(Optional.of(testUser));
        when(userRepository.save(any(UserEntity.class)))
                .thenReturn(testUser);

        // When
        AuthResponseDto result = authService.completeSignup(signUpDto);

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getAccessToken()).isNotEmpty();
        assertThat(result.getRefreshToken()).isNotEmpty();
    }

    @Test
    @DisplayName("회원가입 완료 - 존재하지 않는 사용자")
    void completeSignup_존재하지않는사용자() {
        // Given
        when(userRepository.findByEmailAndIsDeletedFalse("test@example.com"))
                .thenReturn(Optional.empty());

        // When & Then
        assertThatThrownBy(() -> authService.completeSignup(signUpDto))
                .isInstanceOf(CustomException.class)
                .hasFieldOrPropertyWithValue("errorCode", ErrorCode.USER_NOT_FOUND);
    }

    @Test
    @DisplayName("로그인 - 성공")
    void login_성공() {
        // Given
        when(userRepository.findByEmailAndIsDeletedFalse("test@example.com"))
                .thenReturn(Optional.of(testUser));

        // When
        AuthResponseDto result = authService.login(loginDto);

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getAccessToken()).isNotEmpty();
        assertThat(result.getRefreshToken()).isNotEmpty();
    }

    @Test
    @DisplayName("로그인 - 존재하지 않는 사용자")
    void login_존재하지않는사용자() {
        // Given
        when(userRepository.findByEmailAndIsDeletedFalse("test@example.com"))
                .thenReturn(Optional.empty());

        // When & Then
        assertThatThrownBy(() -> authService.login(loginDto))
                .isInstanceOf(CustomException.class)
                .hasMessage("존재하지 않는 사용자입니다.");
    }

    @Test
    @DisplayName("토큰 갱신 - 성공")
    void refreshToken_성공() {
        // Given
        String refreshTokenValue = "valid-refresh-token";
        RefreshToken refreshToken = new RefreshToken(
                refreshTokenValue,
                testUser,
                LocalDateTime.now().plusDays(7)
        );

        when(refreshTokenRepository.findById(refreshTokenValue))
                .thenReturn(Optional.of(refreshToken));

        RefreshRequestDto refreshRequest = new RefreshRequestDto();
        refreshRequest.setRefreshToken(refreshTokenValue);

        // When
        AuthResponseDto result = authService.refreshToken(refreshTokenValue);

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getAccessToken()).isNotEmpty();
        assertThat(result.getRefreshToken()).isNotEmpty();
    }

    @Test
    @DisplayName("토큰 갱신 - 유효하지 않은 리프레시 토큰")
    void refreshToken_유효하지않은토큰() {
        // Given
        String invalidToken = "invalid-refresh-token";
        when(refreshTokenRepository.findById(invalidToken))
                .thenReturn(Optional.empty());

        // When & Then
        assertThatThrownBy(() -> authService.refreshToken(invalidToken))
                .isInstanceOf(CustomException.class)
                .hasFieldOrPropertyWithValue("errorCode", ErrorCode.INVALID_REFRESH_TOKEN);
    }

    @Test
    @DisplayName("토큰 갱신 - 만료된 리프레시 토큰")
    void refreshToken_만료된토큰() {
        // Given
        String expiredToken = "expired-refresh-token";
        RefreshToken refreshToken = new RefreshToken(
                expiredToken,
                testUser,
                LocalDateTime.now().minusDays(1)
        );

        when(refreshTokenRepository.findById(expiredToken))
                .thenReturn(Optional.of(refreshToken));

        // When & Then
        assertThatThrownBy(() -> authService.refreshToken(expiredToken))
                .isInstanceOf(CustomException.class)
                .hasMessage("refreshToken이 만료되었습니다.");
    }
}
