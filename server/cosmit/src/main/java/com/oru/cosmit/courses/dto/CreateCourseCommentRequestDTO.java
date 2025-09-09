package com.oru.cosmit.courses.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateCourseCommentRequestDTO {
    
    @NotNull(message = "코스 ID는 필수입니다")
    private Long courseId;
    
    @NotBlank(message = "댓글 내용은 필수입니다")
    @Size(min = 1, max = 500, message = "댓글 내용은 1~500자 사이여야 합니다")
    private String content;
}