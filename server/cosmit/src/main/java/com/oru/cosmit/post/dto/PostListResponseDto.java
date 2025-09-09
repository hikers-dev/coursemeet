package com.oru.cosmit.post.dto;

import com.oru.cosmit.post.entity.Post;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class PostListResponseDto {
    private Long postId;
    private String title;
    private String authorname;
    private LocalDateTime createAt;

    public static PostListResponseDto from(Post post) {
        return PostListResponseDto.builder()
                .postId(post.getId())
                .title(post.getTitle())
                .authorname(post.getUser().getName())
                .createAt(post.getCreatedAt())
                .build();
    }
}
