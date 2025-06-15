package com.oru.cosmit.courses.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

@Entity
@Getter
@NoArgsConstructor
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private Date birth;
    private Integer height;
    private Integer weight;

    @Column(columnDefinition = "TEXT")
    private String gender;

    @Column(unique = true)
    private String nickname;

    @Column(unique = true)
    private String email;

    @Column(name = "phone_number", unique = true)
    private String phoneNumber;

    @Column(name = "agreed_terms_at")
    private Timestamp agreedTermsAt;

    @Column(name = "agreed_privacy_at")
    private Timestamp agreedPrivacyAt;

    @Column(name = "agreed_marketing_at")
    private Timestamp agreedMarketingAt;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Timestamp createdAt;

    @OneToMany(mappedBy = "user")
    private List<Course> courses;

    @OneToMany(mappedBy = "user")
    private List<CourseComment> comments;

    //오타 수정 필요
    @Column(name = "agreed_location_a")
    private String agreedLocationA;
}
