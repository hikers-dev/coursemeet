package com.oru.cosmit.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;


/**
 * 프론트에서 넘어오는 액세스 토큰 + 추가 정보 DTO
 */

@Builder
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class KakaoSignUpRequestDto {
    private String accessToken;      // 프론트에서 받은 카카오 액세스 토큰
    private String phone;            // 추가 입력 정보
    private String birth;            // YYYY-MM-DD
    private Boolean agreedMarketing; // 마케팅 수신 동의 여부
}

