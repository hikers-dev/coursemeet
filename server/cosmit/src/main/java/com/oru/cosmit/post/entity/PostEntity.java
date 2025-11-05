package com.oru.cosmit.post.entity;

import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.courses.entity.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter @Setter
@NoArgsConstructor
public class PostEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    private UserEntity user;

    @OneToOne
    @JoinColumn(name = "activity_log_id")
    private ActivityLog activityLog;

    private String title;
    private String content;
    private boolean isPublic;

    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }
}


