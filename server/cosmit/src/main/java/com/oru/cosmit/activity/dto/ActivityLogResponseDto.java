package com.oru.cosmit.activity.dto;

import com.oru.cosmit.activity.entity.ActivityLog;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
public class ActivityLogResponseDto {

    private Long id;
    private String activityType;
    private LocalDateTime startedAt;
    private Integer duration;
    private BigDecimal pace;
    private BigDecimal distance;
    private Integer calorie;
    private Integer altitude;
    private Integer earnedPoints;
    private String type;
    private Long courseId;
    private LocalDateTime createdAt;

    public static ActivityLogResponseDto from(ActivityLog entity) {
        ActivityLogResponseDto dto = new ActivityLogResponseDto();
        dto.id = entity.getId();
        dto.activityType = entity.getActivityType();
        dto.startedAt = entity.getStartedAt();
        dto.duration = entity.getDuration();
        dto.pace = entity.getPace();
        dto.distance = entity.getDistance();
        dto.calorie = entity.getCalorie();
        dto.altitude = entity.getAltitude();
        dto.earnedPoints = entity.getEarnedPoints();
        dto.type = entity.getType();
        dto.courseId = entity.getCourseId();
        dto.createdAt = entity.getCreatedAt();
        return dto;
    }
}

