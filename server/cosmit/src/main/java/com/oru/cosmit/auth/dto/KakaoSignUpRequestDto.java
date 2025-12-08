package com.oru.cosmit.auth.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Schema(description = "카카오 회원가입 요청 데이터")
public class KakaoSignUpRequestDto {
    
    @Schema(description = "사용자 이메일", example = "user@example.com", required = true)
    @NotBlank(message = "이메일은 필수입니다")
    @Email(message = "올바른 이메일 형식이 아닙니다")
    private String email;
    
    @Schema(description = "사용자 닉네임 (2~20자, 한글/영문/숫자만)", example = "운동러버", required = true)
    @NotBlank(message = "닉네임은 필수입니다")
    @Size(min = 2, max = 20, message = "닉네임은 2~20자 사이여야 합니다")
    @Pattern(regexp = "^[가-힣a-zA-Z0-9]+$", message = "닉네임은 한글, 영문, 숫자만 사용 가능합니다")
    private String name;
    
    @Schema(description = "생년월일", example = "2000-01-01")
    @Past(message = "생년월일은 과거 날짜여야 합니다")
    private LocalDate birth;
    
    @Schema(description = "키 (cm)", example = "170.0")
    @DecimalMin(value = "50.0", message = "키는 50cm 이상이어야 합니다")
    @DecimalMax(value = "250.0", message = "키는 250cm 이하여야 합니다")
    private Double height;
    
    @Schema(description = "몸무게 (kg)", example = "65.0")
    @DecimalMin(value = "20.0", message = "몸무게는 20kg 이상이어야 합니다")
    @DecimalMax(value = "300.0", message = "몸무게는 300kg 이하여야 합니다")
    private Double weight;
    
    @Schema(description = "성별", example = "남성", allowableValues = {"남성", "여성"})
    @Pattern(regexp = "^(남성|여성)$", message = "성별은 '남성' 또는 '여성'이어야 합니다")
    private String gender;
}
