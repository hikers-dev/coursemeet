package com.oru.cosmit.auth.service;

import com.oru.cosmit.auth.dto.*;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.enums.Role;
import com.oru.cosmit.auth.repository.UserRepository;
import com.oru.cosmit.auth.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    /**
     * 카카오 액세스 토큰 + 사용자 추가 정보로 회원가입/로그인 처리
     */
    public AuthResponseDto kakaoSignUp(KakaoSignUpRequestDto dto) {
        // 1. 카카오에서 유저 정보 가져오기
        KakaoUserInfo kakaoUserInfo = requestUserInfoFromKakao(dto.getAccessToken());

        // 2. 이메일로 유저 검색 (없으면 가입)
        UserEntity user = userRepository.findByEmail(kakaoUserInfo.getEmail())
                .orElseGet(() -> userRepository.save(
                        UserEntity.builder()
                                .email(kakaoUserInfo.getEmail())
                                .nickname(kakaoUserInfo.getNickname())
                                .phone(dto.getPhone())
                                .birth(dto.getBirth())
                                .agreedMarketing(dto.getAgreedMarketing())
                                .role(Role.USER)
                                .build()
                ));

        // 3. JWT 발급 후 응답 생성
        String token = jwtUtil.createToken(user.getEmail());
        return new AuthResponseDto(token, user.getEmail(), user.getNickname());
    }

    /**
     * 카카오 API를 통해 유저 정보 가져오기
     */
    private KakaoUserInfo requestUserInfoFromKakao(String accessToken) {
        RestTemplate restTemplate = new RestTemplate();

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + accessToken);
        HttpEntity<Void> request = new HttpEntity<>(headers);

        ResponseEntity<Map> response = restTemplate.exchange(
                "https://kapi.kakao.com/v2/user/me",
                HttpMethod.GET,
                request,
                Map.class
        );

        Map<String, Object> kakaoAccount = (Map<String, Object>) response.getBody().get("kakao_account");
        Map<String, Object> profile = (Map<String, Object>) kakaoAccount.get("profile");

        return KakaoUserInfo.of(
                (String) kakaoAccount.get("email"),
                (String) profile.get("nickname")
        );
    }
}