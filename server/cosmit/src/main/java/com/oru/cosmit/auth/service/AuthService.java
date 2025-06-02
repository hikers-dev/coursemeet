package com.oru.cosmit.auth.service;

import com.oru.cosmit.auth.dto.*;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.enums.Role;
import com.oru.cosmit.auth.repository.UserRepository;
import com.oru.cosmit.auth.security.JwtProvider;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final JwtProvider jwtProvider;

    public AuthService(UserRepository userRepository, JwtProvider jwtProvider) {
        this.userRepository = userRepository;
        this.jwtProvider = jwtProvider;
    }

    // 1단계: 카카오 사용자 정보만 저장 (최초 로그인 시)
    public UserEntity handleKakaoUser(KakaoUserInfo kakaoUserInfo) {
        return userRepository.findByEmailAndIsDeletedFalse(kakaoUserInfo.getEmail())
                .orElseGet(() -> {
                    UserEntity newUser = new UserEntity();
                    newUser.setEmail(kakaoUserInfo.getEmail());
                    newUser.setNickname(kakaoUserInfo.getNickname());
                    newUser.setRole(Role.USER);
                    newUser.setCreatedAt(LocalDateTime.now());
                    return userRepository.save(newUser);
                });
    }

    // 2단계: 추가 정보 입력 → 사용자 정보 완성 + 토큰 발급
    public AuthResponseDto completeSignup(KakaoSignUpRequestDto dto) {
        UserEntity user = userRepository.findByEmailAndIsDeletedFalse(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(dto.getName());
        user.setPhoneNumber(dto.getPhoneNumber());
        user.setBirth(dto.getBirth());
        user.setHeight(dto.getHeight());
        user.setWeight(dto.getWeight());
        user.setGender(dto.getGender());

        user.setAgreedTermsAt(LocalDateTime.now());
        user.setAgreedPrivacyAt(LocalDateTime.now());
        user.setAgreedMarketingAt(LocalDateTime.now());

        userRepository.save(user);

        String token = jwtProvider.createToken(user.getEmail(), user.getRole());

        AuthResponseDto response = new AuthResponseDto();
        response.setToken(token);
        response.setEmail(user.getEmail());
        response.setNickname(user.getNickname());
        return response;
    }

    // 탈퇴 api
    public void withdrawUser(String token) {
        String email = jwtProvider.getEmailFromToken(token);

        UserEntity user = userRepository.findByEmailAndIsDeletedFalse(email)
                .orElseThrow(() -> new RuntimeException("탈퇴할 유저를 찾을 수 없습니다."));

        user.setIsDeleted(true);
        userRepository.save(user); // 실제 삭제가 아니라 '삭제 상태'로 변경되는것

    }
    // 로그인 jwt 발금 api
    public AuthResponseDto login(KakaoLoginRequestDto dto) {
        UserEntity user = userRepository.findByEmailAndIsDeletedFalse(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("가입된 유저가 없거나 탈퇴 상태입니다."));

        String token = jwtProvider.createToken(user.getEmail(), user.getRole());

        AuthResponseDto response = new AuthResponseDto();
        response.setToken(token);
        response.setEmail(user.getEmail());
        response.setNickname(user.getNickname());
        return response;
    }


}
