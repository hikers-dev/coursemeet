package com.oru.cosmit.auth.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
public class KakaoSignUpRequestDto {
    private String email;
    private String name;

    private String realName;
    private String phoneNumber;
    private LocalDate birth;
    private Integer age; // Entity에는 없지만 향후 확장 가능
    private Double height;
    private Double weight;
    private String gender;
}
