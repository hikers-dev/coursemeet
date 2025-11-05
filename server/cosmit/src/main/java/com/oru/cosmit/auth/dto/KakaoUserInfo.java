package com.oru.cosmit.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor(staticName = "of")
public class KakaoUserInfo {
    private String email;
    private String nickname;
}