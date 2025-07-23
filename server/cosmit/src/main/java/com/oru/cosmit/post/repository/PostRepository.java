package com.oru.cosmit.post.repository;

import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.courses.entity.User;
import com.oru.cosmit.post.entity.PostEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PostRepository extends JpaRepository<PostEntity, Long> {
    Optional<PostEntity> findByIdAndUser(Long id, User user); // 소유자 확인
}
