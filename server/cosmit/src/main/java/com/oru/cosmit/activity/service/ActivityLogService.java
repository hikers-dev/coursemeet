package com.oru.cosmit.activity.service;

import com.oru.cosmit.activity.dto.ActivityLogResponseDto;
import com.oru.cosmit.activity.dto.CreateActivityLogRequestDto;
import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.activity.repository.ActivityLogRepository;
import com.oru.cosmit.auth.entity.UserEntity;
import org.locationtech.jts.geom.LineString;
import org.locationtech.jts.io.WKTReader;
import org.springframework.stereotype.Service;

@Service
public class ActivityLogService {

    private final ActivityLogRepository activityLogRepository;

    public ActivityLogService(ActivityLogRepository activityLogRepository) {
        this.activityLogRepository = activityLogRepository;
    }

    public void saveActivity(CreateActivityLogRequestDto dto, UserEntity user) {
        ActivityLog log = new ActivityLog();
        log.setUser(user);
        log.setActivityType(dto.getActivityType());
        log.setStartedAt(dto.getStartedAt());
        log.setDuration(dto.getDuration());
        log.setDistance(dto.getDistance());
        log.setCalorie(dto.getCalorie());
        log.setAltitude(dto.getAltitude());
        log.setEarnedPoints(dto.getEarnedPoints());
        log.setType(dto.getType());
        log.setCourseId(dto.getCourseId());

        // WKT 형식 문자열을 LineString으로 변환
        try {
            WKTReader reader = new WKTReader();
            log.setRoute((LineString) reader.read(dto.getRouteWKT()));
        } catch (Exception e) {
            throw new RuntimeException("GPS 경로 변환 실패: " + e.getMessage());
        }

        activityLogRepository.save(log);
    }

    public ActivityLogResponseDto getActivityLogByIdAndUser(Long id, UserEntity user) {
        ActivityLog activityLog = activityLogRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new IllegalArgumentException("운동 기록이 없거나 권한이 없습니다."));

        return ActivityLogResponseDto.from(activityLog);
    }

}
