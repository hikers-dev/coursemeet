package com.oru.cosmit.auth.repository;

import com.oru.cosmit.auth.entity.RefreshToken;
import com.oru.cosmit.auth.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

// findByUser : 사용자 기준으로 RT 검색
// deleteByUser : RT 로테이션 시 기존 토큰 삭제용
@Repository
public interface RefreshTokenRepository extends JpaRepository<RefreshToken, String> {
    Optional<RefreshToken> findByUser(UserEntity user);
    void deleteByUser(UserEntity user);
}