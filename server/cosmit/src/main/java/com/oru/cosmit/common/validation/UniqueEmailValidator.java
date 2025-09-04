package com.oru.cosmit.common.validation;

import com.oru.cosmit.auth.repository.UserRepository;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import org.springframework.beans.factory.annotation.Autowired;

/**
 * 이메일 중복 검증을 위한 Validator
 * 이미 존재하는 이메일인지 확인합니다.
 */
public class UniqueEmailValidator implements ConstraintValidator<UniqueEmail, String> {

    @Autowired
    private UserRepository userRepository;

    @Override
    public void initialize(UniqueEmail constraintAnnotation) {
    }

    @Override
    public boolean isValid(String email, ConstraintValidatorContext context) {
        if (email == null || email.trim().isEmpty()) {
            return true; // null이나 빈 값은 다른 검증에서 처리
        }
        
        // 이메일이 이미 존재하는지 확인
        return !userRepository.findByEmailAndIsDeletedFalse(email).isPresent();
    }
}
