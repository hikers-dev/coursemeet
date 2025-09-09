package com.oru.cosmit.activity;

import com.oru.cosmit.activity.dto.CreateActivityLogRequestDto;
import com.oru.cosmit.activity.dto.WeeklyReportResponseDto;
import com.oru.cosmit.activity.service.ActivityLogService;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/activities")
@Tag(name = "운동 기록", description = "운동 기록 저장 및 조회 API")
public class ActivityLogController {

    private final ActivityLogService activityLogService;

    public ActivityLogController(ActivityLogService activityLogService) {
        this.activityLogService = activityLogService;
    }

    @Operation(
        summary = "운동 기록 저장",
        description = "사용자의 운동 기록을 저장합니다. GPS 경로, 운동 시간, 거리, 칼로리 등의 정보를 포함합니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @PostMapping
    public ResponseEntity<ApiResponse<String>> createActivity(
        @Parameter(description = "운동 기록 생성 요청 데이터", required = true)
        @Valid @RequestBody CreateActivityLogRequestDto dto,
        @Parameter(description = "인증된 사용자 정보", hidden = true)
        @AuthenticationPrincipal UserEntity user) {
        activityLogService.saveActivity(dto, user);
        return ResponseEntity.ok(ApiResponse.success("운동 기록 저장 완료"));
    }

    @Operation(
        summary = "특정 운동 기록 조회",
        description = "특정 사용자의 특정 운동 기록을 조회합니다. (공개 마이페이지용)"
    )
    @GetMapping("/user/{userId}/activity/{activityId}")
    public ResponseEntity<ApiResponse<?>> getActivityLogByUser(
        @Parameter(description = "조회할 사용자 ID", example = "1")
        @PathVariable Long userId,
        @Parameter(description = "조회할 운동 기록 ID", example = "1")
        @PathVariable Long activityId) {
        Object activityLog = activityLogService.getActivityLogByUserId(userId, activityId);
        return ResponseEntity.ok(ApiResponse.success(activityLog));
    }

    @Operation(
        summary = "주간 운동 리포트 조회",
        description = "로그인한 사용자의 주간 운동 통계를 조회합니다. 총 운동 횟수, 거리, 시간, 칼로리 등의 정보를 제공합니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @GetMapping("/weekly-report")
    public ResponseEntity<ApiResponse<WeeklyReportResponseDto>> getMyWeeklyReport(
        @Parameter(description = "인증된 사용자 정보", hidden = true)
        @AuthenticationPrincipal UserEntity user) {
        WeeklyReportResponseDto report = activityLogService.getWeeklyReport(user.getId());
        return ResponseEntity.ok(ApiResponse.success(report));
    }
}
