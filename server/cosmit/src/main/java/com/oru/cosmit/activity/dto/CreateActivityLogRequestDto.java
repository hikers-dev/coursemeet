package com.oru.cosmit.activity.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class CreateActivityLogRequestDto {
    private String activityType;
    private LocalDateTime startedAt;
    private Integer duration;
    private BigDecimal averageSpeed;
    private BigDecimal distance;
    private Integer calorie;
    private String routeWKT;
    private Integer altitude;
    private Integer earnedPoints;
    private String type;
    private Long courseId;
}
