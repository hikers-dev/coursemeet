package com.oru.cosmit.activity;

import com.oru.cosmit.activity.dto.CreateActivityLogRequestDto;
import com.oru.cosmit.activity.service.ActivityLogService;
import com.oru.cosmit.auth.entity.UserEntity;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/activities")
public class ActivityLogController {

    private final ActivityLogService activityLogService;

    public ActivityLogController(ActivityLogService activityLogService) {
        this.activityLogService = activityLogService;
    }

    // 운동 기록 저장 API (AT 인증 필요)
    @PostMapping
    public ResponseEntity<?> createActivity(@RequestBody CreateActivityLogRequestDto dto,
                                            @AuthenticationPrincipal UserEntity user) {
        activityLogService.saveActivity(dto, user);
        return ResponseEntity.ok("운동 기록 저장 완료");
    }

    // 운동기록ID로 운동정보 불러오기 API(AT 인증)
    @GetMapping("/{id}")
    public ResponseEntity<?> getActivityLog(@PathVariable long id
                                          , @AuthenticationPrincipal UserEntity user) {
        return ResponseEntity.ok(activityLogService.getActivityLogByIdAndUser(id, user));
    }
}
