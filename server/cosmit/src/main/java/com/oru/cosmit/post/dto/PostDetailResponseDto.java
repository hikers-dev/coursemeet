package com.oru.cosmit.post.dto;

import com.oru.cosmit.common.geo.GeoJsonUtils;
import com.oru.cosmit.post.entity.Post;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class PostDetailResponseDto {

    private Long postId;
    private String title;
    private String nickname;
    private Long userId;
    private LocalDateTime createAt;
    private String route;
    private String content;




    private String exerciseType;
    private LocalDateTime exerciseDate;

    private Double exerciseDistance;   // km
    private Double exerciseSpeed;      // m/s 또는 km/h 원본
    private Integer exerciseDuration;  // sec
    private Integer exerciseCalories;
    private Integer exerciseAltitude;

    private Integer commentCount;

    public static PostDetailResponseDto from(Post post, int commentCount) {

        String routeGeoJson = (post.getActivityLog() != null)
                ? GeoJsonUtils.toGeoJson(post.getActivityLog().getRoute())
                : null;

        return PostDetailResponseDto.builder()
                .postId(post.getId())
                .title(post.getTitle())
                .nickname(post.getUser().getName())
                .userId(post.getUser().getId())
                .createAt(post.getCreatedAt())
                .route(routeGeoJson)
                .content(post.getContent())



                .exerciseType(post.getActivityLog().getActivityType())
                .exerciseDate(post.getActivityLog().getStartedAt())

                .exerciseDistance(
                        post.getActivityLog().getDistance() != null
                                ? post.getActivityLog().getDistance().doubleValue()
                                : null
                )
                .exerciseSpeed(
                        post.getActivityLog().getAverageSpeed() != null
                                ? post.getActivityLog().getAverageSpeed().doubleValue()
                                : null
                )
                .exerciseDuration(post.getActivityLog().getDuration())  // 이미 int
                .exerciseCalories(
                        post.getActivityLog().getCalorie() != null
                                ? post.getActivityLog().getCalorie()
                                : null
                )
                .exerciseAltitude(
                        post.getActivityLog().getAltitude() != null
                                ? post.getActivityLog().getAltitude()
                                : null
                )

                .commentCount(commentCount)
                .build();
    }
}