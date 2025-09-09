package com.oru.cosmit.comment.service;

import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.comment.dto.CommentResponseDto;
import com.oru.cosmit.comment.dto.CreateCommentRequestDto;
import com.oru.cosmit.comment.entity.Comment;
import com.oru.cosmit.comment.repository.CommentRepository;
import com.oru.cosmit.post.entity.Post;
import com.oru.cosmit.post.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentRepository commentRepository;
    private final PostRepository postRepository;

    @CacheEvict(value = "comments", key = "#postId")
    public void createComment(Long postId, CreateCommentRequestDto dto, UserEntity user) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new IllegalArgumentException("게시글이 존재하지 않습니다."));

        Comment comment = Comment.builder()
                .content(dto.getContent())
                .createdAt(LocalDateTime.now())
                .user(user)
                .post(post)
                .build();

        commentRepository.save(comment);
    }

    // 댓글 목록 조회 (N+1 최적화 + 캐싱 적용)
    @Cacheable(value = "comments", key = "#postId")
    public List<CommentResponseDto> getCommentsByPostId(Long postId) {
        List<Comment> comments = commentRepository.findByPostIdWithUser(postId);
        return comments.stream()
                .map(CommentResponseDto::from)
                .toList();
    }

    // 삭제 로직 (소프트 삭제 + 캐시 무효화)
    @CacheEvict(value = "comments", allEntries = true)
    public void deleteComment(Long commentId, UserEntity user) {
        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new IllegalArgumentException("댓글이 존재하지 않습니다."));

        if (!comment.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("본인의 댓글만 삭제할 수 있습니다.");
        }

        comment.setDeletedAt(LocalDateTime.now());
        commentRepository.save(comment);
    }
}