package com.oru.cosmit.courses.service;

import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.repository.UserRepository;
import com.oru.cosmit.courses.dto.UserResponseDto;
import com.oru.cosmit.common.exception.CustomException;
import com.oru.cosmit.common.exception.ErrorCode;
import java.util.List;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Cacheable(value = "users")
    public List<UserEntity> getAllUsers() {
        return userRepository.findAll();
    }

    @Cacheable(value = "users", key = "#id")
    public UserResponseDto getUserById(Long id) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
        
        return UserResponseDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .createdAt(user.getCreatedAt())
                .isOwnProfile(false) // 기본값, 컨트롤러에서 설정
                .build();
    }

    public UserResponseDto getUserByIdWithOwnership(Long id, Long currentUserId) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));
        
        return UserResponseDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .createdAt(user.getCreatedAt())
                .isOwnProfile(id.equals(currentUserId))
                .build();
    }
}