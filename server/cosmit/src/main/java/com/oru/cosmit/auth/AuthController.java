package com.oru.cosmit.auth;

import com.oru.cosmit.auth.dto.*;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.service.AuthService;
import com.oru.cosmit.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "인증", description = "카카오 로그인 및 토큰 관리 API")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @Operation(
        summary = "카카오 로그인 1단계",
        description = "카카오 사용자의 기본 정보를 저장하고 추가 정보 입력을 요청합니다."
    )
    @ApiResponses(value = {
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "200",
            description = "기본 정보 저장 성공",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = ApiResponse.class),
                examples = @ExampleObject(
                    name = "성공 응답",
                    value = """
                        {
                          "success": true,
                          "data": "카카오 기본 정보 저장 완료. 추가 정보를 입력해주세요.",
                          "message": null,
                          "errorCode": null,
                          "timestamp": "2024-01-01T00:00:00"
                        }
                        """
                )
            )
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "400",
            description = "잘못된 요청 데이터",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = ApiResponse.class),
                examples = @ExampleObject(
                    name = "유효성 검증 실패",
                    value = """
                        {
                          "success": false,
                          "data": null,
                          "message": "이메일은 필수입니다",
                          "errorCode": "VALIDATION_ERROR",
                          "timestamp": "2024-01-01T00:00:00"
                        }
                        """
                )
            )
        )
    })
    @PostMapping("/kakao")
    public ResponseEntity<ApiResponse<String>> kakaoStepOne(
        @Parameter(description = "카카오 사용자 기본 정보", required = true)
        @Valid @RequestBody KakaoUserInfo kakaoUserInfo) {
        authService.handleKakaoUser(kakaoUserInfo);
        return ResponseEntity.ok(ApiResponse.success("카카오 기본 정보 저장 완료. 추가 정보를 입력해주세요."));
    }

    @Operation(
        summary = "카카오 회원가입 완료",
        description = "카카오 사용자의 추가 정보를 입력받아 회원가입을 완료하고 인증 토큰을 발급합니다."
    )
    @PostMapping("/kakao/signup")
    public ResponseEntity<ApiResponse<AuthResponseDto>> kakaoStepTwo(
        @Parameter(description = "회원가입 요청 데이터", required = true)
        @Valid @RequestBody KakaoSignUpRequestDto dto) {
        AuthResponseDto response = authService.completeSignup(dto);
        return ResponseEntity.ok(ApiResponse.success(response, "회원가입이 완료되었습니다."));
    }

    @Operation(
        summary = "토큰 갱신",
        description = "리프레시 토큰을 사용하여 새로운 액세스 토큰을 발급받습니다."
    )
    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<AuthResponseDto>> refresh(
        @Parameter(description = "토큰 갱신 요청 데이터", required = true)
        @Valid @RequestBody RefreshRequestDto dto) {
        AuthResponseDto response = authService.refreshToken(dto.getRefreshToken());
        return ResponseEntity.ok(ApiResponse.success(response, "토큰이 갱신되었습니다."));
    }

    @Operation(
        summary = "회원 탈퇴",
        description = "현재 로그인한 사용자의 계정을 탈퇴 처리합니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @DeleteMapping("/withdraw")
    public ResponseEntity<ApiResponse<String>> withdrawUser(
        @Parameter(description = "인증된 사용자 정보", hidden = true)
        @AuthenticationPrincipal UserEntity user) {
        authService.withdrawUser(user);
        return ResponseEntity.ok(ApiResponse.success("회원 탈퇴가 완료되었습니다."));
    }

    @Operation(
        summary = "카카오 로그인",
        description = "기존 회원의 카카오 로그인을 처리하고 인증 토큰을 발급합니다."
    )
    @PostMapping("/kakao/login")
    public ResponseEntity<ApiResponse<AuthResponseDto>> kakaoLogin(
        @Parameter(description = "카카오 로그인 요청 데이터", required = true)
        @Valid @RequestBody KakaoLoginRequestDto dto) {
        AuthResponseDto response = authService.login(dto);
        return ResponseEntity.ok(ApiResponse.success(response, "로그인이 완료되었습니다."));
    }
    
    @Operation(
        summary = "로그아웃",
        description = "현재 사용자의 리프레시 토큰을 제거하여 로그아웃을 처리합니다."
    )
    @io.swagger.v3.oas.annotations.security.SecurityRequirement(name = "bearerAuth")
    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<String>> logout(
        @Parameter(description = "인증된 사용자 정보", hidden = true)
        @AuthenticationPrincipal UserEntity user) {
        authService.logout(user);
        return ResponseEntity.ok(ApiResponse.success("로그아웃 성공"));
    }

    @Operation(
        summary = "닉네임 중복 체크",
        description = "회원가입 시 사용할 닉네임의 중복 여부를 확인합니다."
    )
    @ApiResponses(value = {
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "200",
            description = "닉네임 중복 체크 성공",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = ApiResponse.class),
                examples = @ExampleObject(
                    name = "사용 가능한 닉네임",
                    value = """
                        {
                          "success": true,
                          "data": {
                            "nickname": "러너123",
                            "available": true,
                            "message": "사용 가능한 닉네임입니다."
                          },
                          "message": null,
                          "errorCode": null,
                          "timestamp": "2024-01-01T00:00:00"
                        }
                        """
                )
            )
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "200",
            description = "닉네임 중복 체크 성공 (중복)",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = ApiResponse.class),
                examples = @ExampleObject(
                    name = "중복된 닉네임",
                    value = """
                        {
                          "success": true,
                          "data": {
                            "nickname": "러너123",
                            "available": false,
                            "message": "이미 사용 중인 닉네임입니다."
                          },
                          "message": null,
                          "errorCode": null,
                          "timestamp": "2024-01-01T00:00:00"
                        }
                        """
                )
            )
        ),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(
            responseCode = "400",
            description = "잘못된 요청 데이터",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = ApiResponse.class),
                examples = @ExampleObject(
                    name = "유효성 검증 실패",
                    value = """
                        {
                          "success": false,
                          "data": null,
                          "message": "닉네임은 2~20자 사이여야 합니다",
                          "errorCode": "VALIDATION_ERROR",
                          "timestamp": "2024-01-01T00:00:00"
                        }
                        """
                )
            )
        )
    })
    @PostMapping("/check-nickname")
    public ResponseEntity<ApiResponse<NicknameCheckResponseDto>> checkNickname(
        @Parameter(description = "닉네임 체크 요청 데이터", required = true)
        @Valid @RequestBody NicknameCheckRequestDto dto) {
        NicknameCheckResponseDto response = authService.checkNicknameAvailability(dto.getNickname());
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
