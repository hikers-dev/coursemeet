package com.oru.cosmit.auth.entity;

import com.oru.cosmit.auth.enums.Role;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "users")
public class UserEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

//    @Column(name = "birth")
//    private LocalDate birth;

//    private Double height;
//
//    private Double weight;
//
//    private String gender;

    private String nickname;

    private String email;

//    @Column(name = "phone_number")
//    private String phoneNumber;

    @Column(name = "agreed_terms_at")
    private LocalDateTime agreedTermsAt;

    @Column(name = "agreed_privacy_at")
    private LocalDateTime agreedPrivacyAt;

    @Column(name = "agreed_marketing_at")
    private LocalDateTime agreedMarketingAt;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Enumerated(EnumType.STRING)
    private Role role;

    @Column(name = "is_deleted")
    private Boolean isDeleted = false;


    // Getter & Setter 생략 (Lombok 쓰신다면 @Getter @Setter 추가 가능)
}
