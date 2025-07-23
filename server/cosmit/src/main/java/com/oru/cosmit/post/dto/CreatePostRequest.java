package com.oru.cosmit.post.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreatePostRequest {

    private Long activityLogId;  // 어떤 운동기록을 게시할지
    private String title;
    private String content;
    private boolean isPublic;
}

