package com.oru.cosmit.auth.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(description = "닉네임 중복 체크 응답 DTO")
public class NicknameCheckResponseDto {
    
    @Schema(description = "확인한 닉네임", example = "러너123")
    private String nickname;
    
    @Schema(description = "사용 가능 여부", example = "true")
    private boolean available;
    
    @Schema(description = "결과 메시지", example = "사용 가능한 닉네임입니다.")
    private String message;
}
