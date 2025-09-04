package com.oru.cosmit.validation;

import com.oru.cosmit.auth.dto.KakaoSignUpRequestDto;
import com.oru.cosmit.auth.dto.KakaoLoginRequestDto;
import com.oru.cosmit.post.dto.CreateActivityWithPostRequestDto;
import com.oru.cosmit.comment.dto.CreateCommentRequestDto;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class DtoValidationTest {

    private static Validator validator;

    @BeforeAll
    static void setUp() {
        ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @Test
    @DisplayName("회원가입 DTO - 유효한 데이터")
    void kakaoSignUpDto_유효한데이터() {
        // Given
        KakaoSignUpRequestDto dto = new KakaoSignUpRequestDto();
        dto.setEmail("test@example.com");
        dto.setName("테스트유저");
        dto.setPhoneNumber("010-1234-5678");
        dto.setAge(25);
        dto.setHeight(170.0);
        dto.setWeight(65.0);
        dto.setGender("남성");

        // When
        Set<ConstraintViolation<KakaoSignUpRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isEmpty();
    }

    @Test
    @DisplayName("회원가입 DTO - 잘못된 이메일 형식")
    void kakaoSignUpDto_잘못된이메일형식() {
        // Given
        KakaoSignUpRequestDto dto = new KakaoSignUpRequestDto();
        dto.setEmail("invalid-email");
        dto.setName("테스트유저");

        // When
        Set<ConstraintViolation<KakaoSignUpRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isNotEmpty();
        assertThat(violations).anyMatch(v -> 
            v.getPropertyPath().toString().equals("email") &&
            v.getMessage().contains("올바른 이메일 형식이 아닙니다")
        );
    }

    @Test
    @DisplayName("회원가입 DTO - 잘못된 닉네임 길이")
    void kakaoSignUpDto_잘못된닉네임길이() {
        // Given
        KakaoSignUpRequestDto dto = new KakaoSignUpRequestDto();
        dto.setEmail("test@example.com");
        dto.setName("a");

        // When
        Set<ConstraintViolation<KakaoSignUpRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isNotEmpty();
        assertThat(violations).anyMatch(v -> 
            v.getPropertyPath().toString().equals("name") &&
            v.getMessage().contains("닉네임은 2~20자 사이여야 합니다")
        );
    }

    @Test
    @DisplayName("로그인 DTO - 유효한 데이터")
    void kakaoLoginDto_유효한데이터() {
        // Given
        KakaoLoginRequestDto dto = new KakaoLoginRequestDto();
        dto.setEmail("test@example.com");

        // When
        Set<ConstraintViolation<KakaoLoginRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isEmpty();
    }

    @Test
    @DisplayName("로그인 DTO - 빈 이메일")
    void kakaoLoginDto_빈이메일() {
        // Given
        KakaoLoginRequestDto dto = new KakaoLoginRequestDto();
        dto.setEmail("");

        // When
        Set<ConstraintViolation<KakaoLoginRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isNotEmpty();
        assertThat(violations).anyMatch(v -> 
            v.getPropertyPath().toString().equals("email") &&
            v.getMessage().contains("이메일은 필수입니다")
        );
    }

    @Test
    @DisplayName("게시글 작성 DTO - 유효한 데이터")
    void createActivityWithPostDto_유효한데이터() {
        // Given
        CreateActivityWithPostRequestDto dto = new CreateActivityWithPostRequestDto();
        dto.setTitle("테스트 제목");
        dto.setContent("테스트 내용");
        dto.setActivityType("RUNNING");
        dto.setStartedAt(LocalDateTime.now().minusHours(1));
        dto.setDuration(60);
        dto.setAverageSpeed(new BigDecimal("10.5"));
        dto.setDistance(new BigDecimal("5.0"));
        dto.setCalorie(300);
        dto.setAltitude(100);
        dto.setRouteWKT("LINESTRING(127.0 37.0, 127.1 37.1)");

        // When
        Set<ConstraintViolation<CreateActivityWithPostRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isEmpty();
    }

    @Test
    @DisplayName("게시글 작성 DTO - 잘못된 운동 타입")
    void createActivityWithPostDto_잘못된운동타입() {
        // Given
        CreateActivityWithPostRequestDto dto = new CreateActivityWithPostRequestDto();
        dto.setTitle("테스트 제목");
        dto.setContent("테스트 내용");
        dto.setActivityType("INVALID_TYPE");
        dto.setStartedAt(LocalDateTime.now().minusHours(1));
        dto.setDuration(60);

        // When
        Set<ConstraintViolation<CreateActivityWithPostRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isNotEmpty();
        assertThat(violations).anyMatch(v -> 
            v.getPropertyPath().toString().equals("activityType") &&
            v.getMessage().contains("운동 타입은 RUNNING, WALKING, CYCLING 중 하나여야 합니다")
        );
    }

    @Test
    @DisplayName("게시글 작성 DTO - 잘못된 운동 시간")
    void createActivityWithPostDto_잘못된운동시간() {
        // Given
        CreateActivityWithPostRequestDto dto = new CreateActivityWithPostRequestDto();
        dto.setTitle("테스트 제목");
        dto.setContent("테스트 내용");
        dto.setActivityType("RUNNING");
        dto.setStartedAt(LocalDateTime.now().minusHours(1));
        dto.setDuration(0);

        // When
        Set<ConstraintViolation<CreateActivityWithPostRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isNotEmpty();
        assertThat(violations).anyMatch(v -> 
            v.getPropertyPath().toString().equals("duration") &&
            v.getMessage().contains("운동 시간은 1분 이상이어야 합니다")
        );
    }

    @Test
    @DisplayName("댓글 작성 DTO - 유효한 데이터")
    void createCommentDto_유효한데이터() {
        // Given
        CreateCommentRequestDto dto = new CreateCommentRequestDto();
        dto.setContent("테스트 댓글 내용");

        // When
        Set<ConstraintViolation<CreateCommentRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isEmpty();
    }

    @Test
    @DisplayName("댓글 작성 DTO - 빈 내용")
    void createCommentDto_빈내용() {
        // Given
        CreateCommentRequestDto dto = new CreateCommentRequestDto();
        dto.setContent("");

        // When
        Set<ConstraintViolation<CreateCommentRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isNotEmpty();
        assertThat(violations).anyMatch(v -> 
            v.getPropertyPath().toString().equals("content") &&
            v.getMessage().contains("댓글 내용은 필수입니다")
        );
    }

    @Test
    @DisplayName("댓글 작성 DTO - 너무 긴 내용")
    void createCommentDto_너무긴내용() {
        // Given
        CreateCommentRequestDto dto = new CreateCommentRequestDto();
        dto.setContent("a".repeat(501));

        // When
        Set<ConstraintViolation<CreateCommentRequestDto>> violations = validator.validate(dto);

        // Then
        assertThat(violations).isNotEmpty();
        assertThat(violations).anyMatch(v -> 
            v.getPropertyPath().toString().equals("content") &&
            v.getMessage().contains("댓글 내용은 1~500자 사이여야 합니다")
        );
    }
}
