package com.oru.cosmit.activity.entity;

import com.oru.cosmit.auth.entity.UserEntity;
import jakarta.persistence.*;
import lombok.*;
import org.locationtech.jts.geom.LineString;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Entity
@Builder
@Table(name = "activity")
public class ActivityLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 연관관계
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private UserEntity user;

    // 운동 정보
    private String activityType; // 산책/등산/러닝
    @Column(name = "started_at")
    private LocalDateTime startedAt; // 운동 시작 시간
    private Integer duration; // 운동 지속 시간
    private BigDecimal averageSpeed; // 평균 속도
    private BigDecimal distance; // 이동 거리
    private Integer calorie; // 소모 칼로리
    @Column(columnDefinition = "geometry(LineString,4326)")
    private LineString route; // 이동 경로
    private Integer altitude; // 누적 고도
}

