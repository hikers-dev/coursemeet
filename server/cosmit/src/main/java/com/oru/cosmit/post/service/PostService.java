package com.oru.cosmit.post.service;

import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.activity.repository.ActivityLogRepository;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.common.geo.GeoJsonUtils;
import com.oru.cosmit.post.dto.CreateActivityWithPostRequestDto;
import com.oru.cosmit.post.dto.PostListResponseDto;
import com.oru.cosmit.post.entity.Post;
import com.oru.cosmit.post.repository.PostRepository;
import com.oru.cosmit.post.dto.PostDetailResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.locationtech.jts.io.WKTReader;
import org.locationtech.jts.geom.LineString;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final ActivityLogRepository activityLogRepository;

    @Transactional
    @CacheEvict(value = "posts", allEntries = true)
    public void createPostWithActivity(CreateActivityWithPostRequestDto dto, UserEntity user) {
        // 1. 운동기록 저장
        LineString route = null;
        if (dto.getRouteWKT() != null && !dto.getRouteWKT().isEmpty()) {
            try {
                WKTReader reader = new WKTReader();
                route = (LineString) reader.read(dto.getRouteWKT());
                route.setSRID(4326); // WGS84 좌표계
            } catch (Exception e) {
                throw new IllegalArgumentException("Invalid WKT format for route", e);
            }
        }
        
        ActivityLog log = ActivityLog.builder()
                .user(user)
                .activityType(dto.getActivityType())
                .startedAt(dto.getStartedAt())
                .duration(dto.getDuration())
                .averageSpeed(dto.getAverageSpeed())
                .distance(dto.getDistance())
                .calorie(dto.getCalorie())
                .route(route)
                .altitude(dto.getAltitude())
                .build();

        activityLogRepository.save(log);

        // 2. 게시글 저장
        Post post = Post.builder()
                .user(user)
                .activityLog(log)
                .title(dto.getTitle())
                .content(dto.getContent())
                .createdAt(java.time.LocalDateTime.now())
                .build();

        postRepository.save(post);
    }

    // 전체 게시글 목록 (N+1 최적화 + 캐싱 적용)
    @Cacheable(value = "posts", key = "#page")
    public Page<PostListResponseDto> getAllPosts(int page) {
        Pageable pageable = PageRequest.of(page, 10, Sort.by("createdAt").descending());
        
        // 최적화된 쿼리 사용
        List<Post> posts = postRepository.findAllWithUserAndActivityLog();
        
        // 댓글 수 조회 추가
        List<Long> postIds = posts.stream()
                .map(Post::getId)
                .collect(Collectors.toList());

        var commentCounts = postRepository.getCommentCounts(postIds);

        var commentCountMap = commentCounts.stream()
                .collect(Collectors.toMap(
                        c -> c.getPostId(),
                        c -> c.getCommentCount()
                ));

        // 페이징 처리
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), posts.size());
        List<Post> pagedPosts = posts.subList(start, end);

        return new PageImpl<>(
            pagedPosts.stream()
                .map(post -> PostListResponseDto.from(
                        post,
                        commentCountMap.getOrDefault(post.getId(), 0L)
                ))
                .collect(Collectors.toList()),
            pageable,
            posts.size()
        );
    }

    // 특정 유저의 게시글 목록 (N+1 최적화 + 캐싱 적용)
    @Cacheable(value = "posts", key = "'user:' + #userId + ':page:' + #page")
    public Page<PostListResponseDto> getPostsByUser(Long userId, int page) {
        Pageable pageable = PageRequest.of(page, 10, Sort.by("createdAt").descending());

        // 최적화된 쿼리 사용
        List<Post> posts = postRepository.findByUserIdWithUserAndActivityLog(userId);

        // 댓글 수 조회 추가
        List<Long> postIds = posts.stream()
                .map(Post::getId)
                .collect(Collectors.toList());

        var commentCounts = postRepository.getCommentCounts(postIds);

        var commentCountMap = commentCounts.stream()
                .collect(Collectors.toMap(
                        c -> c.getPostId(),
                        c -> c.getCommentCount()
                ));

        // 페이징 처리
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), posts.size());
        List<Post> pagedPosts = posts.subList(start, end);

        return new PageImpl<>(
            pagedPosts.stream()
                .map(post -> PostListResponseDto.from(
                        post,
                        commentCountMap.getOrDefault(post.getId(), 0L)
                ))
                .collect(Collectors.toList()),
            pageable,
            posts.size()
        );
    }

    // 게시글 삭제 (소프트 삭제 + 캐시 무효화)
    @CacheEvict(value = "posts", allEntries = true)
    public void deletePost(Long postId, UserEntity user) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new IllegalArgumentException("게시글이 존재하지 않습니다."));

        if (!post.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("본인의 게시글만 삭제할 수 있습니다.");
        }

        post.setDeletedAt(LocalDateTime.now());
        postRepository.save(post);
    }
    @Transactional(readOnly = true)
    public PostDetailResponseDto getPostDetail(Long postId) {

        Post post = postRepository.findDetailById(postId)
                .orElseThrow(() -> new IllegalArgumentException("게시글이 존재하지 않습니다."));

        int commentCount = postRepository.countComments(postId);

        return PostDetailResponseDto.builder()
                .postId(post.getId())
                .title(post.getTitle())
                .nickname(post.getUser().getName())
                .userId(post.getUser().getId())
                .createAt(post.getCreatedAt())
                .route(GeoJsonUtils.toGeoJson(post.getActivityLog().getRoute()))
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
                .exerciseDuration(post.getActivityLog().getDuration())
                .exerciseCalories(post.getActivityLog().getCalorie())
                .exerciseAltitude(post.getActivityLog().getAltitude())
                .commentCount(commentCount)
                .build();
    }
}
