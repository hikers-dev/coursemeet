package com.oru.cosmit.auth.repository;

import com.oru.cosmit.auth.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findByEmail(String email);
    Optional<UserEntity> findByEmailAndIsDeletedFalse(String email);
    
    // 닉네임 중복 체크 (삭제되지 않은 사용자만)
    boolean existsByNameAndIsDeletedFalse(String name);
}
