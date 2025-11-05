package com.oru.cosmit.activity.repository;

import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.auth.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {
    Optional<ActivityLog> findByIdAndUser(Long id, UserEntity user);
    // 기본 CRUD 사용
}
