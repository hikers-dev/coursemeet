package com.oru.cosmit.activity.entity;

import com.oru.cosmit.auth.entity.UserEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.locationtech.jts.geom.LineString;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "activity")
public class ActivityLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 산책, 러닝, 등산 등 운동 종류
    private String activityType;

    // 운동 시작 시각
    private LocalDateTime startedAt;

    // 운동 시간 (초 단위)
    private Integer duration;

    // 평균 속도 (km/h)
    private BigDecimal pace;

    // 이동 거리 (m)
    private BigDecimal distance;

    // 소비 칼로리
    private Integer calorie;

    // GPS 경로 (LineString 형식)
    @Column(columnDefinition = "geometry(LineString, 4326)")
    private LineString route;

    // 누적 고도
    private Integer altitude;

    // 획득 포인트
    private Integer earnedPoints;

    // 운동 타입 (예: walking, running 등)
    private String type;

    // 사용자 연관 정보
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private UserEntity user;

    // 코스 정보 (null 가능)
    @Column(name = "course_id")
    private Long courseId;

    // createdAt 자동 저장
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}

