package com.oru.cosmit.post.service;

import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.activity.repository.ActivityLogRepository;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.post.dto.CreatePostRequest;
import com.oru.cosmit.post.entity.PostEntity;
import com.oru.cosmit.post.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final ActivityLogRepository activityLogRepository;

    public void createPost(CreatePostRequest dto, UserEntity user) {
        ActivityLog activityLog = activityLogRepository.findByIdAndUser(dto.getActivityLogId(), user)
                .orElseThrow(() -> new IllegalArgumentException("해당 운동기록이 존재하지 않거나 권한이 없습니다."));

        PostEntity post = new PostEntity();
        post.setUser(user);
        post.setActivityLog(activityLog);
        post.setTitle(dto.getTitle());
        post.setContent(dto.getContent());
        post.setIsPublic(dto.isPublic());

        postRepository.save(post);
    }
}


