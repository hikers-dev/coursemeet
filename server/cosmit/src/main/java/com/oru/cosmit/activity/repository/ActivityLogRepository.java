package com.oru.cosmit.activity.repository;

import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.auth.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {
    
    // 특정 활동 기록 조회 (N+1 최적화)
    @Query("SELECT a FROM ActivityLog a " +
           "JOIN FETCH a.user " +
           "WHERE a.id = :activityId AND a.user.id = :userId")
    Optional<ActivityLog> findByIdAndUserIdWithUser(@Param("activityId") Long activityId, 
                                                   @Param("userId") Long userId);
    
    // 최근 7일치 유저의 운동기록 조회 (N+1 최적화)
    @Query("SELECT a FROM ActivityLog a " +
           "JOIN FETCH a.user " +
           "WHERE a.user.id = :userId AND a.startedAt BETWEEN :start AND :end " +
           "ORDER BY a.startedAt DESC")
    List<ActivityLog> findByUserIdAndStartedAtBetweenWithUser(@Param("userId") Long userId, 
                                                             @Param("start") LocalDateTime start, 
                                                             @Param("end") LocalDateTime end);
    
    // 기존 메서드들 (하위 호환성 유지)
    Optional<ActivityLog> findByIdAndUserId(Long activityId, Long userId);
    List<ActivityLog> findByUserIdAndStartedAtBetween(Long userId, LocalDateTime start, LocalDateTime end);
}
