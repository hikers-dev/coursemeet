package com.oru.cosmit.auth.service;

import com.oru.cosmit.auth.dto.*;
import com.oru.cosmit.auth.entity.RefreshToken;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.enums.Role;
import com.oru.cosmit.auth.repository.RefreshTokenRepository;
import com.oru.cosmit.auth.repository.UserRepository;
import com.oru.cosmit.auth.security.JwtProvider;
import com.oru.cosmit.common.exception.CustomException;
import com.oru.cosmit.common.exception.ErrorCode;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@Transactional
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
    @CacheEvict(value = "users", allEntries = true)
    public UserEntity handleKakaoUser(KakaoUserInfo kakaoUserInfo) {
        // 먼저 삭제되지 않은 사용자 확인
        return userRepository.findByEmailAndIsDeletedFalse(kakaoUserInfo.getEmail())
                .orElseGet(() -> {
                    // 삭제되지 않은 사용자가 없으면, 삭제된 사용자도 확인
                    return userRepository.findByEmail(kakaoUserInfo.getEmail())
                            .map(existingUser -> {
                                // 삭제된 사용자가 있으면 복구
                                existingUser.setIsDeleted(false);
                                existingUser.setCreatedAt(LocalDateTime.now()); // 재가입 시간으로 업데이트
                                return userRepository.save(existingUser);
                            })
                            .orElseGet(() -> {
                                // 완전히 새로운 사용자 생성
                                UserEntity newUser = new UserEntity();
                                newUser.setEmail(kakaoUserInfo.getEmail());
                                newUser.setRole(Role.USER);
                                newUser.setCreatedAt(LocalDateTime.now());
                                return userRepository.save(newUser);
                            });
                });
    }

    // 2단계: 추가 정보 입력 → 사용자 정보 완성 + 토큰 발급
    @CacheEvict(value = "users", allEntries = true)
    public AuthResponseDto completeSignup(KakaoSignUpRequestDto dto) {
        UserEntity user = userRepository.findByEmailAndIsDeletedFalse(dto.getEmail())
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        // 유저 정보 업데이트
        user.setName(dto.getName());
        user.setAgreedTermsAt(LocalDateTime.now());
        user.setAgreedPrivacyAt(LocalDateTime.now());
        user.setAgreedMarketingAt(LocalDateTime.now());
        
        // 추가 정보 저장
        if (dto.getBirth() != null) {
            user.setBirth(dto.getBirth());
        }
        if (dto.getHeight() != null) {
            user.setHeight(dto.getHeight());
        }
        if (dto.getWeight() != null) {
            user.setWeight(dto.getWeight());
        }
        if (dto.getGender() != null) {
            // '남성' → 'male', '여성' → 'female' 변환
            String genderValue = dto.getGender().equals("남성") ? "male" : 
                                dto.getGender().equals("여성") ? "female" : dto.getGender();
            user.setGender(genderValue);
        }
        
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
        response.setNickname(user.getName());
        response.setUserId(user.getId());

        return response;
    }

    // 탈퇴 api
    @CacheEvict(value = "users", allEntries = true)
    public void withdrawUser(UserEntity user) {
        refreshTokenRepository.deleteByUser(user);
        user.setIsDeleted(true);
        userRepository.save(user);
    }

    public AuthResponseDto login(KakaoLoginRequestDto dto) {
        // 1. 유저 확인
        UserEntity user = userRepository.findByEmailAndIsDeletedFalse(dto.getEmail())
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND, "존재하지 않는 사용자입니다."));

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
        response.setNickname(user.getName());
        response.setUserId(user.getId());

        return response;
    }

    // 리프레시 토큰
    public AuthResponseDto refreshToken(String refreshTokenValue) {
        // 1. DB에서 refreshToken 찾기
        RefreshToken token = refreshTokenRepository.findById(refreshTokenValue)
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_REFRESH_TOKEN));

        // 2. 만료됐는지 확인
        if (token.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new CustomException(ErrorCode.EXPIRED_TOKEN, "refreshToken이 만료되었습니다.");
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
        response.setNickname(user.getName());
        response.setUserId(user.getId());

        return response;
    }
    
    // 로그아웃 로직 (refreshToken 삭제)
    public void logout(UserEntity user) {
        refreshTokenRepository.deleteByUser(user); // 해당 유저의 RT 삭제
    }

    // 닉네임 중복 체크
    public NicknameCheckResponseDto checkNicknameAvailability(String nickname) {
        boolean isAvailable = !userRepository.existsByNameAndIsDeletedFalse(nickname);
        
        String message = isAvailable 
            ? "사용 가능한 닉네임입니다." 
            : "이미 사용 중인 닉네임입니다.";
        
        return NicknameCheckResponseDto.builder()
                .nickname(nickname)
                .available(isAvailable)
                .message(message)
                .build();
    }
}