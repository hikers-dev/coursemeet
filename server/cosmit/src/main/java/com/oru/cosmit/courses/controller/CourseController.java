package com.oru.cosmit.courses.controller;

import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.common.dto.ApiResponse;
import com.oru.cosmit.courses.dto.CourseCommentResponseDTO;
import com.oru.cosmit.courses.dto.CourseResponseDTO;
import com.oru.cosmit.courses.dto.CreateCourseCommentRequestDTO;
import com.oru.cosmit.courses.service.CourseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@Tag(name = "코스", description = "운동 코스 정보 및 댓글 관리 API")
public class CourseController {
    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @Operation(
        summary = "코스 목록 조회",
        description = "모든 운동 코스 목록을 조회합니다. type 파라미터로 특정 타입의 코스만 필터링할 수 있습니다."
    )
    @GetMapping
    public ResponseEntity<ApiResponse<List<CourseResponseDTO>>> getCourses(
        @Parameter(description = "코스 타입 (선택사항)", example = "running")
        @RequestParam(required = false) String type) {
        List<CourseResponseDTO> courses = courseService.getCourses(type);
        return ResponseEntity.ok(ApiResponse.success(courses));
    }

    @Operation(
        summary = "특정 코스 조회",
        description = "ID로 특정 운동 코스의 상세 정보를 조회합니다."
    )
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CourseResponseDTO>> getCourseById(
        @Parameter(description = "조회할 코스 ID", example = "1")
        @PathVariable Long id) {
        CourseResponseDTO course = courseService.getCourseById(id);
        return ResponseEntity.ok(ApiResponse.success(course));
    }

    @Operation(
        summary = "코스 댓글 목록 조회",
        description = "특정 코스에 작성된 댓글 목록을 조회합니다."
    )
    @GetMapping("/{id}/comments")
    public ResponseEntity<ApiResponse<List<CourseCommentResponseDTO>>> getCommentsByCourseId(
        @Parameter(description = "조회할 코스 ID", example = "1")
        @PathVariable Long id) {
        List<CourseCommentResponseDTO> comments = courseService.getCommentsByCourseId(id);
        return ResponseEntity.ok(ApiResponse.success(comments));
    }

    @Operation(
        summary = "코스 댓글 작성",
        description = "특정 코스에 댓글을 작성합니다. 인증이 필요합니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @PostMapping("/comments")
    public ResponseEntity<ApiResponse<String>> createComment(
        @Parameter(description = "코스 댓글 생성 요청 데이터", required = true)
        @Valid @RequestBody CreateCourseCommentRequestDTO dto,
        @Parameter(description = "인증된 사용자 정보", hidden = true)
        @AuthenticationPrincipal UserEntity user) {
        courseService.createComment(dto, user);
        return ResponseEntity.ok(ApiResponse.success("코스 댓글이 작성되었습니다."));
    }
}
