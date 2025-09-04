package com.oru.cosmit.common.dto;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

class ApiResponseTest {

    @Test
    @DisplayName("성공 응답 생성 - 데이터 포함")
    void success_데이터포함() {
        // Given
        String testData = "테스트 데이터";

        // When
        ApiResponse<String> response = ApiResponse.success(testData);

        // Then
        assertThat(response.isSuccess()).isTrue();
        assertThat(response.getData()).isEqualTo(testData);
        assertThat(response.getMessage()).isNull();
        assertThat(response.getErrorCode()).isNull();
        assertThat(response.getTimestamp()).isNotNull();
    }

    @Test
    @DisplayName("성공 응답 생성 - 메시지 포함")
    void success_메시지포함() {
        // Given
        String testData = "테스트 데이터";
        String message = "작업이 완료되었습니다.";

        // When
        ApiResponse<String> response = ApiResponse.success(testData, message);

        // Then
        assertThat(response.isSuccess()).isTrue();
        assertThat(response.getData()).isEqualTo(testData);
        assertThat(response.getMessage()).isEqualTo(message);
        assertThat(response.getErrorCode()).isNull();
        assertThat(response.getTimestamp()).isNotNull();
    }

    @Test
    @DisplayName("성공 응답 생성 - 메시지만")
    void success_메시지만() {
        // Given
        String message = "작업이 완료되었습니다.";

        // When
        ApiResponse<String> response = ApiResponse.success(message);

        // Then
        assertThat(response.isSuccess()).isTrue();
        assertThat(response.getData()).isNull();
        assertThat(response.getMessage()).isEqualTo(message);
        assertThat(response.getErrorCode()).isNull();
        assertThat(response.getTimestamp()).isNotNull();
    }

    @Test
    @DisplayName("에러 응답 생성 - 메시지만")
    void error_메시지만() {
        // Given
        String errorMessage = "에러가 발생했습니다.";

        // When
        ApiResponse<String> response = ApiResponse.error(errorMessage);

        // Then
        assertThat(response.isSuccess()).isFalse();
        assertThat(response.getData()).isNull();
        assertThat(response.getMessage()).isEqualTo(errorMessage);
        assertThat(response.getErrorCode()).isNull();
        assertThat(response.getTimestamp()).isNotNull();
    }

    @Test
    @DisplayName("에러 응답 생성 - 메시지와 에러코드")
    void error_메시지와에러코드() {
        // Given
        String errorMessage = "에러가 발생했습니다.";
        String errorCode = "ERROR_001";

        // When
        ApiResponse<String> response = ApiResponse.error(errorMessage, errorCode);

        // Then
        assertThat(response.isSuccess()).isFalse();
        assertThat(response.getData()).isNull();
        assertThat(response.getMessage()).isEqualTo(errorMessage);
        assertThat(response.getErrorCode()).isEqualTo(errorCode);
        assertThat(response.getTimestamp()).isNotNull();
    }

    @Test
    @DisplayName("빌더 패턴 테스트")
    void builder_패턴테스트() {
        // Given
        String testData = "테스트 데이터";
        String message = "빌더 패턴 테스트";
        LocalDateTime timestamp = LocalDateTime.now();

        // When
        ApiResponse<String> response = ApiResponse.<String>builder()
                .success(false)
                .data(testData)
                .message(message)
                .errorCode("BUILDER_TEST")
                .timestamp(timestamp)
                .build();

        // Then
        assertThat(response.isSuccess()).isFalse();
        assertThat(response.getData()).isEqualTo(testData);
        assertThat(response.getMessage()).isEqualTo(message);
        assertThat(response.getErrorCode()).isEqualTo("BUILDER_TEST");
        assertThat(response.getTimestamp()).isEqualTo(timestamp);
    }

    @Test
    @DisplayName("기본값 테스트")
    void 기본값_테스트() {
        // When
        ApiResponse<String> response = new ApiResponse<>();

        // Then
        assertThat(response.isSuccess()).isTrue();
        assertThat(response.getTimestamp()).isNotNull();
    }

    @Test
    @DisplayName("복잡한 객체 데이터 테스트")
    void 복잡한객체_데이터테스트() {
        // Given
        TestData testData = new TestData("테스트", 123);

        // When
        ApiResponse<TestData> response = ApiResponse.success(testData);

        // Then
        assertThat(response.isSuccess()).isTrue();
        assertThat(response.getData()).isEqualTo(testData);
        assertThat(response.getData().getName()).isEqualTo("테스트");
        assertThat(response.getData().getValue()).isEqualTo(123);
    }


    private static class TestData {
        private String name;
        private int value;

        public TestData(String name, int value) {
            this.name = name;
            this.value = value;
        }

        public String getName() { return name; }
        public int getValue() { return value; }

        @Override
        public boolean equals(Object obj) {
            if (this == obj) return true;
            if (obj == null || getClass() != obj.getClass()) return false;
            TestData testData = (TestData) obj;
            return value == testData.value && name.equals(testData.name);
        }

        @Override
        public int hashCode() {
            return java.util.Objects.hash(name, value);
        }
    }
}
