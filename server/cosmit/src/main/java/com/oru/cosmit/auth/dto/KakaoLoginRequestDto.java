package com.oru.cosmit.auth.dto;

import lombok.Getter;
import lombok.Setter;

/**
 * 카카오 로그인 요청 DTO
 */
@Getter
@Setter
public class KakaoLoginRequestDto {
    private String email;  // 프론트에서 로그인 시 이메일 전달
}
