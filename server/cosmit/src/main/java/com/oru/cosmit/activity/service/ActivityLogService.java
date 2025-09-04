package com.oru.cosmit.activity.service;

import com.oru.cosmit.activity.dto.ActivityLogResponseDto;
import com.oru.cosmit.activity.dto.CreateActivityLogRequestDto;
import com.oru.cosmit.activity.dto.WeeklyReportResponseDto;
import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.activity.repository.ActivityLogRepository;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.common.geo.GeoJsonUtils;
import lombok.RequiredArgsConstructor;
import org.locationtech.jts.geom.Geometry;
import org.locationtech.jts.geom.LineString;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ActivityLogService {

    private final ActivityLogRepository activityLogRepository;

    public ActivityLogResponseDto saveActivity(CreateActivityLogRequestDto dto, UserEntity user) {
        // WKT 문자열을 Geometry로 변환
        Geometry geometry = GeoJsonUtils.fromWKT(dto.getRouteGeoJson(), 4326);
        
        if (!(geometry instanceof LineString route)) {
            throw new IllegalArgumentException("경로 정보는 LineString 형식이어야 합니다.");
        }

        ActivityLog log = ActivityLog.builder()
                .user(user)
                .activityType(dto.getActivityType())
                .startedAt(dto.getStartedAt())
                .duration(dto.getDuration())
                .averageSpeed(dto.getAverageSpeed())
                .distance(dto.getDistance())
                .calorie(dto.getCalorie())
                .route(route)
                .altitude(dto.getAltitude())
                .build();

        ActivityLog savedLog = activityLogRepository.save(log);
        return ActivityLogResponseDto.from(savedLog);
    }

    // 특정 활동 기록 조회 (N+1 최적화 적용)
    public ActivityLogResponseDto getActivityLogByUserId(Long userId, Long activityId) {
        ActivityLog activityLog = activityLogRepository.findByIdAndUserIdWithUser(activityId, userId)
                .orElseThrow(() -> new IllegalArgumentException("해당 사용자의 운동기록이 없습니다."));
        return ActivityLogResponseDto.from(activityLog);
    }

    // 주간 리포트 관련 (N+1 최적화 적용)
    public WeeklyReportResponseDto getWeeklyReport(Long userId) {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime oneWeekAgo = now.minusDays(7);

        List<ActivityLog> logs = activityLogRepository.findByUserIdAndStartedAtBetweenWithUser(userId, oneWeekAgo, now);

        int activityCount = logs.size();
        int totalDuration = logs.stream().mapToInt(ActivityLog::getDuration).sum();
        BigDecimal totalDistance = logs.stream()
                .map(ActivityLog::getDistance)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return WeeklyReportResponseDto.builder()
                .activityCount(activityCount)
                .totalDuration(totalDuration)
                .totalDistance(totalDistance)
                .build();
    }
}
