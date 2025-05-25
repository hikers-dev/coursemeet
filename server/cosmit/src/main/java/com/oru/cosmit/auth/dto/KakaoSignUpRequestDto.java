package com.oru.cosmit.auth.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class KakaoSignUpRequestDto {
    private String email;
    private String nickname;

    private String realName;
    private String phoneNumber;
    private String birthDate;
    private Integer age; // Entity에는 없지만 향후 확장 가능
    private Double height;
    private Double weight;
    private String gender;
}
