package com.oru.cosmit.auth.controller;

import com.oru.cosmit.auth.dto.*;
import com.oru.cosmit.auth.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // 1단계: 카카오 기본 정보 저장
    @PostMapping("/kakao")
    public ResponseEntity<String> kakaoStepOne(@RequestBody KakaoUserInfo kakaoUserInfo) {
        authService.handleKakaoUser(kakaoUserInfo);
        return ResponseEntity.ok("카카오 기본 정보 저장 완료. 추가 정보를 입력해주세요.");
    }

    // 2단계: 추가 정보 입력 + 로그인 완료 처리
    @PostMapping("/kakao/signup")
    public ResponseEntity<AuthResponseDto> kakaoStepTwo(@RequestBody KakaoSignUpRequestDto dto) {
        AuthResponseDto response = authService.completeSignup(dto);
        return ResponseEntity.ok(response);
    }
}
