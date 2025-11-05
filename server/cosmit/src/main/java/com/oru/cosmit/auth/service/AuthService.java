package com.oru.cosmit.auth.service;

import com.oru.cosmit.auth.dto.*;
import com.oru.cosmit.auth.entity.RefreshToken;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.enums.Role;
import com.oru.cosmit.auth.repository.RefreshTokenRepository;
import com.oru.cosmit.auth.repository.UserRepository;
import com.oru.cosmit.auth.security.JwtProvider;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final JwtProvider jwtProvider;
    private final RefreshTokenRepository refreshTokenRepository;

    public AuthService(UserRepository userRepository,
                       RefreshTokenRepository refreshTokenRepository,
                       JwtProvider jwtProvider) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.jwtProvider = jwtProvider;
    }
    // 1단계: 카카오 사용자 정보만 저장 (최초 로그인 시)
    public UserEntity handleKakaoUser(KakaoUserInfo kakaoUserInfo) {
        return userRepository.findByEmailAndIsDeletedFalse(kakaoUserInfo.getEmail())
                .orElseGet(() -> {
                    UserEntity newUser = new UserEntity();
                    newUser.setEmail(kakaoUserInfo.getEmail());
                    newUser.setRole(Role.USER);
                    newUser.setCreatedAt(LocalDateTime.now());
                    return userRepository.save(newUser);
                });
    }

    // 2단계: 추가 정보 입력 → 사용자 정보 완성 + 토큰 발급
    public AuthResponseDto completeSignup(KakaoSignUpRequestDto dto) {
        UserEntity user = userRepository.findByEmailAndIsDeletedFalse(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 유저 정보 업데이트
        user.setName(dto.getName());
        user.setAgreedTermsAt(LocalDateTime.now());
        user.setAgreedPrivacyAt(LocalDateTime.now());
        user.setAgreedMarketingAt(LocalDateTime.now());
        userRepository.save(user);

        // ✅ accessToken 생성 (JWT)
        String accessToken = jwtProvider.createAccessToken(user.getEmail(), user.getRole());

        // ✅ refreshToken 생성 (UUID)
        String refreshToken = UUID.randomUUID().toString();
        LocalDateTime expiresAt = LocalDateTime.now().plusDays(90); // 90일 유효
        RefreshToken rt = new RefreshToken(refreshToken, user, expiresAt);
        refreshTokenRepository.save(rt); // ✅ RT DB 저장

        // 응답 DTO 구성
        AuthResponseDto response = new AuthResponseDto();
        response.setAccessToken(accessToken);
        response.setRefreshToken(refreshToken);
        response.setEmail(user.getEmail());
        response.setNickname(user.getNickname());

        return response;
    }


    // 탈퇴 api
    public void withdrawUser(UserEntity user) {
        user.setIsDeleted(true);
        userRepository.save(user);
    }



    public AuthResponseDto login(KakaoLoginRequestDto dto) {
        // 1. 유저 확인
        UserEntity user = userRepository.findByEmailAndIsDeletedFalse(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("존재하지 않는 사용자입니다."));

        // 2. accessToken 발급
        String accessToken = jwtProvider.createAccessToken(user.getEmail(), user.getRole());

        // 3. refreshToken UUID 생성
        String refreshTokenValue = UUID.randomUUID().toString();
        LocalDateTime expiresAt = LocalDateTime.now().plusDays(90); // 유효기간 90일

        // 4. 기존 refreshToken 삭제 (rotation 방식)
        refreshTokenRepository.deleteByUser(user);

        // 5. 새 refreshToken 저장
        RefreshToken refreshToken = new RefreshToken(refreshTokenValue, user, expiresAt);
        refreshTokenRepository.save(refreshToken);

        // 6. 응답 반환
        AuthResponseDto response = new AuthResponseDto();
        response.setAccessToken(accessToken);
        response.setRefreshToken(refreshTokenValue);
        response.setNickname(user.getNickname());

        return response;
    }

    // 리프레시 토큰
    public AuthResponseDto refreshToken(String refreshTokenValue) {
        // 1. DB에서 refreshToken 찾기
        RefreshToken token = refreshTokenRepository.findById(refreshTokenValue)
                .orElseThrow(() -> new RuntimeException("유효하지 않은 refreshToken입니다."));

        // 2. 만료됐는지 확인
        if (token.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("refreshToken이 만료되었습니다.");
        }

        // 3. 해당 유저 가져오기
        UserEntity user = token.getUser();

        // 4. accessToken 새로 발급
        String newAccessToken = jwtProvider.createAccessToken(user.getEmail(), user.getRole());

        // 5. refreshToken rotation → 기존 RT 삭제 + 새 RT 발급
        refreshTokenRepository.delete(token); // 기존 RT 삭제

        String newRefreshTokenValue = UUID.randomUUID().toString();
        LocalDateTime newExpiresAt = LocalDateTime.now().plusDays(90);

        RefreshToken newRefreshToken = new RefreshToken(newRefreshTokenValue, user, newExpiresAt);
        refreshTokenRepository.save(newRefreshToken); // 새 RT 저장

        // 6. 응답 구성
        AuthResponseDto response = new AuthResponseDto();
        response.setAccessToken(newAccessToken);
        response.setRefreshToken(newRefreshTokenValue);
        response.setEmail(user.getEmail());
        response.setNickname(user.getNickname());

        return response;
    }
    // 로그아웃 로직 (refreshToken 삭제)
    public void logout(UserEntity user) {
        refreshTokenRepository.deleteByUser(user); // 해당 유저의 RT 삭제
    }


}



//    // 로그인 jwt 발급 api
//    public AuthResponseDto login(KakaoLoginRequestDto dto) {
//        UserEntity user = userRepository.findByEmailAndIsDeletedFalse(dto.getEmail())
//                .orElseThrow(() -> new RuntimeException("가입된 유저가 없거나 탈퇴 상태입니다."));
//
//        String token = jwtProvider.createToken(user.getEmail(), user.getRole());
//
//        AuthResponseDto response = new AuthResponseDto();
//        response.setToken(token);
//        response.setEmail(user.getEmail());
//        response.setNickname(user.getNickname());
//        return response;
//    }