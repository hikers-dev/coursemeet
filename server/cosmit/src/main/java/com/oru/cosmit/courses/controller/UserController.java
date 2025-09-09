package com.oru.cosmit.courses.controller;

import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.courses.dto.UserResponseDto;
import com.oru.cosmit.courses.service.UserService;
import com.oru.cosmit.common.dto.ApiResponse;
import com.oru.cosmit.common.exception.CustomException;
import com.oru.cosmit.common.exception.ErrorCode;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@Tag(name = "사용자", description = "사용자 정보 관리 API")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @Operation(
        summary = "사용자 목록 조회",
        description = "모든 사용자 목록을 조회합니다. (관리자용)"
    )
    @GetMapping
    public ResponseEntity<ApiResponse<List<UserEntity>>> getUsers() {
        List<UserEntity> users = userService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.success(users, "사용자 목록을 성공적으로 조회했습니다."));
    }

    @Operation(
        summary = "사용자 프로필 조회",
        description = "특정 사용자의 프로필 정보를 조회합니다. 인증이 필요하며, 본인 프로필인지 여부도 함께 반환됩니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<UserResponseDto>> getUserById(
            @Parameter(description = "조회할 사용자 ID", example = "1")
            @PathVariable Long id,
            @Parameter(description = "인증된 사용자 정보", hidden = true)
            @AuthenticationPrincipal UserEntity currentUser
    ) {
        // 토큰이 없거나 유효하지 않은 경우
        if (currentUser == null) {
            throw new CustomException(ErrorCode.UNAUTHORIZED);
        }
        
        UserResponseDto user = userService.getUserByIdWithOwnership(id, currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success(user, "사용자 정보를 성공적으로 조회했습니다."));
    }
}
