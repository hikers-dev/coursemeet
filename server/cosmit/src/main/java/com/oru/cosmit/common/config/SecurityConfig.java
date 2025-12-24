package com.oru.cosmit.common.config;

import com.oru.cosmit.auth.repository.UserRepository;
import com.oru.cosmit.auth.security.JwtAuthenticationFilter;
import com.oru.cosmit.auth.security.JwtProvider;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfig {

    private final JwtProvider jwtProvider;
    private final UserRepository userRepository;

    public SecurityConfig(JwtProvider jwtProvider, UserRepository userRepository) {
        this.jwtProvider = jwtProvider;
        this.userRepository = userRepository;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        // Swagger UI 및 API 문서 허용 (개발 환경에서만)
                        .requestMatchers("/swagger-ui/**", "/swagger-ui.html", "/api-docs/**", "/v3/api-docs/**").permitAll()
                        // 인증 관련 API 허용
                        .requestMatchers("/api/auth/kakao", "/api/auth/kakao/signup", "/api/auth/kakao/login", "/api/auth/refresh", "/api/auth/check-nickname").permitAll()
                        // 공개 API 허용
                        .requestMatchers("/api/courses", "/api/courses/{id}", "/api/courses/{id}/comments", "/api/comments/posts/{postId}","api/posts/**").permitAll()
                        .requestMatchers("/actuator/health").permitAll()
                        // 나머지는 인증 필요
                        .anyRequest().authenticated()
                )
                .addFilterBefore(new JwtAuthenticationFilter(jwtProvider, userRepository),
                        UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
