package com.oru.cosmit.common.exception;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(CustomException.class)
    public ResponseEntity<Map<String, Object>> handleCustomException(CustomException e) {
        log.error("CustomException 발생: {}", e.getMessage());
        
        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", e.getErrorCode().getHttpStatus().value());
        response.put("error", e.getErrorCode().getHttpStatus().getReasonPhrase());
        response.put("code", e.getErrorCode().getCode());
        response.put("message", e.getMessage());
        
        return ResponseEntity.status(e.getErrorCode().getHttpStatus()).body(response);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationExceptions(MethodArgumentNotValidException e) {
        log.warn("검증 실패: {}", e.getMessage());
        
        Map<String, String> errors = new HashMap<>();
        e.getBindingResult().getAllErrors().forEach((error) -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });
        
        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", ErrorCode.INVALID_INPUT.getHttpStatus().value());
        response.put("error", ErrorCode.INVALID_INPUT.getHttpStatus().getReasonPhrase());
        response.put("code", ErrorCode.INVALID_INPUT.getCode());
        response.put("message", "입력 데이터가 유효하지 않습니다.");
        response.put("errors", errors);
        
        return ResponseEntity.status(ErrorCode.INVALID_INPUT.getHttpStatus()).body(response);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleException(Exception e) {
        log.error("예상치 못한 예외 발생: {}", e.getMessage(), e);
        
        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", ErrorCode.INTERNAL_SERVER_ERROR.getHttpStatus().value());
        response.put("error", ErrorCode.INTERNAL_SERVER_ERROR.getHttpStatus().getReasonPhrase());
        response.put("code", ErrorCode.INTERNAL_SERVER_ERROR.getCode());
        response.put("message", ErrorCode.INTERNAL_SERVER_ERROR.getMessage());
        
        return ResponseEntity.status(ErrorCode.INTERNAL_SERVER_ERROR.getHttpStatus()).body(response);
    }
}
