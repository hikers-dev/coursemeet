package com.oru.cosmit.courses.dto;

import com.oru.cosmit.courses.entity.CourseComment;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class CourseCommentResponseDTO {
    private Long id;
    private String content;
    private LocalDateTime createdAt;
    private String userNickname;

    public CourseCommentResponseDTO(CourseComment comment) {
        this.id = comment.getId();
        this.content = comment.getContent();
        this.createdAt = comment.getCreatedAt().toLocalDateTime();
        this.userNickname = comment.getUser().getNickname();
    }
}