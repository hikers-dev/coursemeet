package com.oru.cosmit.post;

import com.oru.cosmit.activity.service.ActivityLogService;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.common.dto.ApiResponse;
import com.oru.cosmit.post.dto.CreateActivityWithPostRequestDto;
import com.oru.cosmit.post.dto.PostListResponseDto;
import com.oru.cosmit.post.dto.PostDetailResponseDto;
import com.oru.cosmit.post.service.PostService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import org.springframework.data.domain.Page;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/posts")
@Tag(name = "게시글", description = "운동 기록과 함께 게시글을 작성하고 관리하는 API")
public class PostController {

    private final PostService postService;
    private final ActivityLogService activityLogService;

    @Operation(
        summary = "운동 기록 + 게시글 작성",
        description = "운동 기록과 함께 게시글을 작성합니다. 운동 데이터와 게시글 내용을 함께 저장합니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @PostMapping("/with-activityPost")
    public ResponseEntity<ApiResponse<String>> createPostWithActivity(
        @Parameter(description = "운동 기록과 게시글 생성 요청 데이터", required = true)
        @Valid @RequestBody CreateActivityWithPostRequestDto dto,
        @Parameter(description = "인증된 사용자 정보", hidden = true)
        @AuthenticationPrincipal UserEntity user) {
        postService.createPostWithActivity(dto, user);
        return ResponseEntity.ok(ApiResponse.success("운동기록 + 게시글 저장 완료"));
    }

    @Operation(
        summary = "전체 게시글 목록 조회",
        description = "모든 사용자의 게시글을 최신순으로 조회합니다. 페이징을 지원합니다."
    )
    @GetMapping
    public ResponseEntity<ApiResponse<Page<PostListResponseDto>>> getPosts(
        @Parameter(description = "페이지 번호 (0부터 시작)", example = "0")
        @RequestParam(defaultValue = "0") int page) {
        Page<PostListResponseDto> posts = postService.getAllPosts(page);
        return ResponseEntity.ok(ApiResponse.success(posts));
    }

    @Operation(
        summary = "사용자별 게시글 목록 조회",
        description = "특정 사용자가 작성한 게시글을 최신순으로 조회합니다. 페이징을 지원합니다."
    )
    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<Page<PostListResponseDto>>> getPostsByUser(
        @Parameter(description = "조회할 사용자 ID", example = "1")
        @PathVariable Long userId,
        @Parameter(description = "페이지 번호 (0부터 시작)", example = "0")
        @RequestParam(defaultValue = "0") int page) {
        Page<PostListResponseDto> posts = postService.getPostsByUser(userId, page);
        return ResponseEntity.ok(ApiResponse.success(posts));
    }

    @Operation(
        summary = "단일 게시글 상세 조회",
        description = "게시글 ID를 이용해 해당 게시글의 상세 정보를 조회합니다."
    )
    @GetMapping("/{postId}")
    public ResponseEntity<ApiResponse<PostDetailResponseDto>> getPostDetail(
        @Parameter(description = "조회할 게시글 ID", example = "1")
        @PathVariable Long postId
    ) {
        PostDetailResponseDto dto = postService.getPostDetail(postId);
        return ResponseEntity.ok(ApiResponse.success(dto));
    }

    @Operation(
        summary = "게시글 삭제",
        description = "본인이 작성한 게시글을 삭제합니다. 다른 사용자의 게시글은 삭제할 수 없습니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @DeleteMapping("/{postId}")
    public ResponseEntity<ApiResponse<String>> deletePost(
        @Parameter(description = "삭제할 게시글 ID", example = "1")
        @PathVariable Long postId,
        @Parameter(description = "인증된 사용자 정보", hidden = true)
        @AuthenticationPrincipal UserEntity user) {
        postService.deletePost(postId, user);
        return ResponseEntity.ok(ApiResponse.success("게시글이 삭제되었습니다."));
    }
}
