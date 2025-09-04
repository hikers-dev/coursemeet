package com.oru.cosmit.auth.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(description = "닉네임 중복 체크 요청 DTO")
public class NicknameCheckRequestDto {
    
    @Schema(description = "확인할 닉네임", example = "러너123", minLength = 2, maxLength = 20)
    @NotBlank(message = "닉네임은 필수입니다")
    @Size(min = 2, max = 20, message = "닉네임은 2~20자 사이여야 합니다")
    private String nickname;
}
