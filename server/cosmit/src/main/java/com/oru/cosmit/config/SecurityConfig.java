package com.oru.cosmit.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(authorize -> authorize
                        .requestMatchers("/actuator/health").permitAll()  // ✅ 헬스체크 허용
                        .anyRequest().authenticated()                     // ✅ 그 외는 인증 필요
                )
                .oauth2Login(); // 이미 oauth2-client 사용 중이라면 필요

        return http.build();
    }
}