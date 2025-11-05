package com.oru.cosmit.auth;

import com.oru.cosmit.auth.dto.*;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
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

    //2단계: 추가 정보 입력 + 로그인 완료 처리
    @PostMapping("/kakao/signup")
    public ResponseEntity<AuthResponseDto> kakaoStepTwo(@RequestBody KakaoSignUpRequestDto dto) {
        AuthResponseDto response = authService.completeSignup(dto);
        return ResponseEntity.ok(response);
    }

    // 토큰 리프레시 (RT1으로 AT2, RT2 재발급)
    @PostMapping("/refresh")
    public ResponseEntity<AuthResponseDto> refresh(@RequestBody RefreshRequestDto dto) {
        AuthResponseDto response = authService.refreshToken(dto.getRefreshToken());
        return ResponseEntity.ok(response);
    }

    // 회원 탈퇴 api
    @DeleteMapping("/withdraw")
    public ResponseEntity<String> withdrawUser(@AuthenticationPrincipal UserEntity user) {
        authService.withdrawUser(user);
        return ResponseEntity.ok("회원 탈퇴가 완료되었습니다.");
    }


    // 로그인 jwt 재발급 api
    @PostMapping("/kakao/login")
    public ResponseEntity<AuthResponseDto> kakaoLogin(@RequestBody KakaoLoginRequestDto dto) {
        AuthResponseDto response = authService.login(dto);
        return ResponseEntity.ok(response);
    }
    // 로그아웃 API (RT 제거)
    @PostMapping("/logout")
    public ResponseEntity<String> logout(@AuthenticationPrincipal UserEntity user) {
        authService.logout(user);
        return ResponseEntity.ok("로그아웃 성공");
    }


}
