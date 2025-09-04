package com.oru.cosmit.comment;

import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.comment.dto.CreateCommentRequestDto;
import com.oru.cosmit.comment.service.CommentService;
import com.oru.cosmit.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import com.oru.cosmit.comment.dto.CommentResponseDto;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@RestController
@RequiredArgsConstructor
@RequestMapping("/api/comments")
@Tag(name = "댓글", description = "게시글 댓글 관리 API")
public class CommentController {

    private final CommentService commentService;

    @Operation(
        summary = "댓글 작성",
        description = "특정 게시글에 댓글을 작성합니다. 인증이 필요합니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @PostMapping("/posts/{postId}")
    public ResponseEntity<ApiResponse<String>> createComment(
        @Parameter(description = "댓글을 작성할 게시글 ID", example = "1")
        @PathVariable Long postId,
        @Parameter(description = "댓글 생성 요청 데이터", required = true)
        @Valid @RequestBody CreateCommentRequestDto dto,
        @Parameter(description = "인증된 사용자 정보", hidden = true)
        @AuthenticationPrincipal UserEntity user) {
        commentService.createComment(postId, dto, user);
        return ResponseEntity.ok(ApiResponse.success("댓글 작성 완료"));
    }

    @Operation(
        summary = "게시글 댓글 목록 조회",
        description = "특정 게시글에 작성된 댓글 목록을 조회합니다."
    )
    @GetMapping("/posts/{postId}")
    public ResponseEntity<ApiResponse<List<CommentResponseDto>>> getComments(
        @Parameter(description = "조회할 게시글 ID", example = "1")
        @PathVariable Long postId) {
        List<CommentResponseDto> comments = commentService.getCommentsByPostId(postId);
        return ResponseEntity.ok(ApiResponse.success(comments));
    }

    @Operation(
        summary = "댓글 삭제",
        description = "본인이 작성한 댓글을 삭제합니다. 다른 사용자의 댓글은 삭제할 수 없습니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @DeleteMapping("/{commentId}")
    public ResponseEntity<ApiResponse<String>> deleteComment(
        @Parameter(description = "삭제할 댓글 ID", example = "1")
        @PathVariable Long commentId,
        @Parameter(description = "인증된 사용자 정보", hidden = true)
        @AuthenticationPrincipal UserEntity user) {
        commentService.deleteComment(commentId, user);
        return ResponseEntity.ok(ApiResponse.success("댓글이 삭제되었습니다."));
    }
}