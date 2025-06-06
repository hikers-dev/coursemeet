package com.oru.cosmit.courses.dto;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateCourseCommentRequestDTO {
    private Long userId;
    private Long courseId;
    private String content;
}