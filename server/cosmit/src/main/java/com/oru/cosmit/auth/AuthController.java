package com.oru.cosmit.auth;

import com.oru.cosmit.auth.dto.AuthResponseDto;
import com.oru.cosmit.auth.dto.KakaoSignUpRequestDto;
import com.oru.cosmit.auth.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /**
     * 카카오 로그인 + 추가 정보 기입 후 회원가입 처리
     */
    @PostMapping("/kakao/signup")
    public ResponseEntity<AuthResponseDto> kakaoSignUp(@RequestBody KakaoSignUpRequestDto dto) {
        AuthResponseDto response = authService.kakaoSignUp(dto);
        return ResponseEntity.ok(response);
    }
}
