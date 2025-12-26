package com.oru.cosmit.auth.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AuthResponseDto {
    private String accessToken;
    private String refreshToken;
    private String email;
    private String nickname;
    private Long userId;
}
