package com.oru.cosmit.comment.dto;

import com.oru.cosmit.comment.entity.Comment;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class CommentResponseDto {
    private Long commentId;
    private Long userId;
    private String content;
    private String authorName;
    private LocalDateTime createAt;

    public static CommentResponseDto from(Comment comment) {
        return CommentResponseDto.builder()
                .commentId(comment.getId())
                .userId(comment.getUser().getId())
                .content(comment.getContent())
                .authorName(comment.getUser().getName())
                .createAt(comment.getCreatedAt())
                .build();
    }
}