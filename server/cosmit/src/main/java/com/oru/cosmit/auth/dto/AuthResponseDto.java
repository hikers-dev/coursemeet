package com.oru.cosmit.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * 로그인 성공 시 클라이언트에 반환할 응답 DTO
 */
@Getter
@AllArgsConstructor
public class AuthResponseDto {
    private String token;
    private String email;
    private String nickname;
}