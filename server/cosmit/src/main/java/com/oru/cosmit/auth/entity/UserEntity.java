package com.oru.cosmit.auth.entity;

import com.oru.cosmit.auth.enums.Role;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;
    private String nickname;
    private String phone;
    private String birth;

    @Enumerated(EnumType.STRING)
    private Role role;

    private Boolean agreedMarketing;
}
