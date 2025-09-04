package com.oru.cosmit.activity.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
public class WeeklyReportResponseDto {
    private int activityCount;         // 활동 수
    private int totalDuration;         // 총 시간 (분 단위)
    private BigDecimal totalDistance;  // 총 거리 (km)
}