package com.oru.cosmit.common.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/**
 * Swagger/OpenAPI 설정
 * API 문서화를 위한 설정을 담당합니다.
 */
@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI openAPI() {
        return new OpenAPI()
                .info(apiInfo())
                .servers(servers())
                .components(components())
                .addSecurityItem(securityRequirement());
    }

    private Info apiInfo() {
        return new Info()
                .title("CourseMeet API")
                .description("""
                        CourseMeet 애플리케이션의 REST API 문서
                        
                        ## 주요 기능
                        - **인증**: 카카오 로그인, JWT 토큰 관리, 닉네임 중복 체크
                        - **운동 기록**: 운동 데이터 저장 및 조회, 주간 리포트
                        - **게시글**: 운동 기록과 함께 게시글 작성
                        - **코스**: 운동 코스 정보 및 댓글
                        - **댓글**: 게시글 및 코스 댓글 기능
                        - **사용자**: 사용자 프로필 조회
                        
                        ## 인증 방식
                        - JWT Bearer Token 사용
                        - Authorization 헤더에 "Bearer {token}" 형식으로 전송
                        - 토큰이 필요한 API는 🔒 표시
                        
                        ## 응답 형식
                        모든 API는 일관된 응답 형식을 사용합니다:
                        
                        ### 성공 응답
                        ```json
                        {
                          "success": true,
                          "data": "실제 데이터",
                          "message": "성공 메시지",
                          "timestamp": "2024-01-01T00:00:00"
                        }
                        ```
                        
                        ### 에러 응답
                        ```json
                        {
                          "success": false,
                          "message": "에러 메시지",
                          "errorCode": "ERROR_CODE",
                          "timestamp": "2024-01-01T00:00:00"
                        }
                        ```
                        
                        ## 테스트 데이터
                        - 개발 환경에서 `data.sql`에 포함된 테스트 데이터 사용
                        - 카카오 로그인 테스트: `test@example.com` / `kakao_access_token`
                        """)
                .version("1.1.0")
                .contact(new Contact()
                        .name("CourseMeet Team")
                        .email("support@coursemeet.com")
                        .url("https://coursemeet.com"))
                .license(new License()
                        .name("MIT License")
                        .url("https://opensource.org/licenses/MIT"));
    }

    private List<Server> servers() {
        return List.of(
                new Server()
                        .url("http://localhost:8081")
                        .description("개발 서버 (Spring Boot)"),
                new Server()
                        .url("http://localhost:8080")
                        .description("Docker 개발 서버"),
                new Server()
                        .url("https://api.coursemeet.com")
                        .description("프로덕션 서버")
        );
    }

    private Components components() {
        return new Components()
                .addSecuritySchemes("bearerAuth", new SecurityScheme()
                        .type(SecurityScheme.Type.HTTP)
                        .scheme("bearer")
                        .bearerFormat("JWT")
                        .description("JWT 토큰을 입력하세요. 'Bearer ' 접두사는 자동으로 추가됩니다."));
    }

    private SecurityRequirement securityRequirement() {
        return new SecurityRequirement().addList("bearerAuth");
    }
}
