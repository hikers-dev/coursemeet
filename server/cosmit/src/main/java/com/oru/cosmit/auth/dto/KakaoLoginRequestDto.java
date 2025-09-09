package com.oru.cosmit.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

/**
 * 카카오 로그인 요청 DTO
 */
@Getter
@Setter
public class KakaoLoginRequestDto {
    
    @NotBlank(message = "이메일은 필수입니다")
    @Email(message = "올바른 이메일 형식이 아닙니다")
    private String email;  // 프론트에서 로그인 시 이메일 전달
}
