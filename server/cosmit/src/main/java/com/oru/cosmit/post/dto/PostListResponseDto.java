package com.oru.cosmit.post.dto;

import com.oru.cosmit.common.geo.GeoJsonUtils;
import com.oru.cosmit.post.entity.Post;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class PostListResponseDto {
    private Long postId;
    private String title;
    private String nickname;
    private Long userId;
    private LocalDateTime createdAt;
    private String route;
    private Long commentCount;



    public static PostListResponseDto from(Post post, Long commentCount) {
        String routeGeoJson = (post.getActivityLog() != null)
                ? GeoJsonUtils.toGeoJson(post.getActivityLog().getRoute())
                : null;
        return PostListResponseDto.builder()
                .postId(post.getId())
                .title(post.getTitle())
                .nickname(post.getUser().getName())
                .userId(post.getUser().getId())
                .createdAt(post.getCreatedAt())
                .route(routeGeoJson)
                .commentCount(commentCount)
                .build();
    }
}
