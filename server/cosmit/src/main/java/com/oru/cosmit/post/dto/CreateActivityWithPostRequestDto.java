package com.oru.cosmit.post.dto;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class CreateActivityWithPostRequestDto {

    // 게시글
    @NotBlank(message = "제목은 필수입니다")
    @Size(min = 1, max = 100, message = "제목은 1~100자 사이여야 합니다")
    private String title;
    
    @NotBlank(message = "내용은 필수입니다")
    @Size(min = 1, max = 2000, message = "내용은 1~2000자 사이여야 합니다")
    private String content;

    // 운동기록
    @NotBlank(message = "운동 타입은 필수입니다")
    @Pattern(regexp = "^(RUNNING|WALKING|CYCLING)$", message = "운동 타입은 RUNNING, WALKING, CYCLING 중 하나여야 합니다")
    private String activityType;
    
    @NotNull(message = "시작 시간은 필수입니다")
    @PastOrPresent(message = "시작 시간은 현재 시간 이전이어야 합니다")
    private LocalDateTime startedAt;
    
    @NotNull(message = "운동 시간은 필수입니다")
    @Min(value = 1, message = "운동 시간은 1분 이상이어야 합니다")
    @Max(value = 1440, message = "운동 시간은 24시간(1440분) 이하여야 합니다")
    private Integer duration;
    
    @DecimalMin(value = "0.0", message = "평균 속도는 0 이상이어야 합니다")
    @DecimalMax(value = "100.0", message = "평균 속도는 100 이하여야 합니다")
    private BigDecimal averageSpeed;
    
    @DecimalMin(value = "0.0", message = "거리는 0 이상이어야 합니다")
    @DecimalMax(value = "1000.0", message = "거리는 1000km 이하여야 합니다")
    private BigDecimal distance;
    
    @Min(value = 0, message = "칼로리는 0 이상이어야 합니다")
    @Max(value = 10000, message = "칼로리는 10000 이하여야 합니다")
    private Integer calorie;
    
    @NotBlank(message = "경로 정보는 필수입니다")
    private String routeWKT;
    
    @Min(value = -1000, message = "고도는 -1000m 이상이어야 합니다")
    @Max(value = 9000, message = "고도는 9000m 이하여야 합니다")
    private Integer altitude;
}