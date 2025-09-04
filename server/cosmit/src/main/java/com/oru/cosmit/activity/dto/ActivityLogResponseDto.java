package com.oru.cosmit.activity.dto;

import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.common.geo.GeoJsonUtils;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
public class ActivityLogResponseDto {

    private Long id;
    private String activityType;
    private LocalDateTime startedAt;
    private Integer duration;
    private BigDecimal averageSpeed;
    private BigDecimal distance;
    private Integer calorie;
    private String routeGeoJson;
    private Integer altitude;

    public static ActivityLogResponseDto from(ActivityLog entity) {
        ActivityLogResponseDto dto = new ActivityLogResponseDto();
        dto.id = entity.getId();
        dto.activityType = entity.getActivityType();
        dto.startedAt = entity.getStartedAt();
        dto.duration = entity.getDuration();
        dto.averageSpeed = entity.getAverageSpeed();
        dto.distance = entity.getDistance();
        dto.calorie = entity.getCalorie();
        dto.routeGeoJson = (entity.getRoute() != null) ? GeoJsonUtils.toGeoJson(entity.getRoute()) : null;
        dto.altitude = entity.getAltitude();
        return dto;
    }
}

