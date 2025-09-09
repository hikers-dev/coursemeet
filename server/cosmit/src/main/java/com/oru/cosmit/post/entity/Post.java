package com.oru.cosmit.post.entity;

import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.auth.entity.UserEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "post")
@Getter
@Setter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Post {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 연관관계
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private UserEntity user;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "activity_log_id",
            nullable = false,
            unique = true,
            foreignKey = @ForeignKey(name = "fk_post_activity_log"))
    private ActivityLog activityLog;

    // 게시글 정보
    private String title;
    private String content;

    @Column(name = "created_at")
    private LocalDateTime createdAt;         // 생성일자
    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;     // 삭제일자
}


