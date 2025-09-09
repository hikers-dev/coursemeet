package com.oru.cosmit.post;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.enums.Role;
import com.oru.cosmit.post.dto.CreateActivityWithPostRequestDto;
import com.oru.cosmit.post.dto.PostListResponseDto;
import com.oru.cosmit.post.service.PostService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(PostController.class)
class PostControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private PostService postService;

    @Autowired
    private ObjectMapper objectMapper;

    private CreateActivityWithPostRequestDto createDto;
    private PostListResponseDto postResponseDto;
    private Page<PostListResponseDto> postPage;

    @BeforeEach
    void setUp() {
        createDto = new CreateActivityWithPostRequestDto();
        createDto.setTitle("테스트 게시글");
        createDto.setContent("테스트 내용");
        createDto.setActivityType("RUNNING");
        createDto.setStartedAt(LocalDateTime.now().minusHours(1));
        createDto.setDuration(1800);
        createDto.setAverageSpeed(new BigDecimal("10.5"));
        createDto.setDistance(new BigDecimal("5.0"));
        createDto.setCalorie(300);
        createDto.setAltitude(100);
        createDto.setRouteWKT("LINESTRING(127.0 37.0, 127.1 37.1)");

        postResponseDto = PostListResponseDto.builder()
                .postId(1L)
                .title("테스트 게시글")
                .authorname("테스트유저")
                .createAt(LocalDateTime.now())
                .build();

        postPage = new PageImpl<>(List.of(postResponseDto), PageRequest.of(0, 10), 1);
    }

    @Test
    @DisplayName("운동 기록 + 게시글 작성 - 성공")
    @WithMockUser(username = "test@example.com", roles = "USER")
    void createPostWithActivity_성공() throws Exception {
        // Given
        doNothing().when(postService).createPostWithActivity(any(CreateActivityWithPostRequestDto.class), any(UserEntity.class));

        // When & Then
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").value("운동기록 + 게시글 저장 완료"));

        verify(postService, times(1)).createPostWithActivity(any(CreateActivityWithPostRequestDto.class), any(UserEntity.class));
    }

    @Test
    @DisplayName("운동 기록 + 게시글 작성 - 유효성 검증 실패")
    @WithMockUser(username = "test@example.com", roles = "USER")
    void createPostWithActivity_유효성검증실패() throws Exception {
        // Given
        CreateActivityWithPostRequestDto invalidDto = new CreateActivityWithPostRequestDto();
        invalidDto.setTitle(""); // 빈 제목
        invalidDto.setContent("테스트 내용");
        invalidDto.setActivityType("INVALID_TYPE"); // 잘못된 운동 타입

        // When & Then
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidDto)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("전체 게시글 목록 조회 - 성공")
    void getPosts_성공() throws Exception {
        // Given
        when(postService.getAllPosts(eq(0))).thenReturn(postPage);

        // When & Then
        mockMvc.perform(get("/api/posts")
                        .param("page", "0"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content").isArray())
                .andExpect(jsonPath("$.data.content[0].title").value("테스트 게시글"))
                .andExpect(jsonPath("$.data.content[0].authorname").value("테스트유저"));

        verify(postService, times(1)).getAllPosts(0);
    }

    @Test
    @DisplayName("전체 게시글 목록 조회 - 기본 페이지")
    void getPosts_기본페이지() throws Exception {
        // Given
        when(postService.getAllPosts(eq(0))).thenReturn(postPage);

        // When & Then
        mockMvc.perform(get("/api/posts")) // page 파라미터 없이
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        verify(postService, times(1)).getAllPosts(0);
    }

    @Test
    @DisplayName("사용자별 게시글 목록 조회 - 성공")
    void getPostsByUser_성공() throws Exception {
        // Given
        when(postService.getPostsByUser(eq(1L), eq(0))).thenReturn(postPage);

        // When & Then
        mockMvc.perform(get("/api/posts/user/1")
                        .param("page", "0"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content").isArray())
                .andExpect(jsonPath("$.data.content[0].title").value("테스트 게시글"))
                .andExpect(jsonPath("$.data.content[0].authorname").value("테스트유저"));

        verify(postService, times(1)).getPostsByUser(1L, 0);
    }

    @Test
    @DisplayName("사용자별 게시글 목록 조회 - 기본 페이지")
    void getPostsByUser_기본페이지() throws Exception {
        // Given
        when(postService.getPostsByUser(eq(1L), eq(0))).thenReturn(postPage);

        // When & Then
        mockMvc.perform(get("/api/posts/user/1")) // page 파라미터 없이
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        verify(postService, times(1)).getPostsByUser(1L, 0);
    }

    @Test
    @DisplayName("게시글 삭제 - 성공")
    @WithMockUser(username = "test@example.com", roles = "USER")
    void deletePost_성공() throws Exception {
        // Given
        doNothing().when(postService).deletePost(eq(1L), any(UserEntity.class));

        // When & Then
        mockMvc.perform(delete("/api/posts/1")
                        .with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data").value("게시글이 삭제되었습니다."));

        verify(postService, times(1)).deletePost(1L, any(UserEntity.class));
    }

    @Test
    @DisplayName("게시글 삭제 - 인증되지 않은 사용자")
    void deletePost_인증되지않은사용자() throws Exception {
        // When & Then
        mockMvc.perform(delete("/api/posts/1")
                        .with(csrf()))
                .andExpect(status().isUnauthorized());

        verify(postService, never()).deletePost(any(), any());
    }

    @Test
    @DisplayName("게시글 작성 - 인증되지 않은 사용자")
    void createPostWithActivity_인증되지않은사용자() throws Exception {
        // When & Then
        mockMvc.perform(post("/api/posts/with-activityPost")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createDto)))
                .andExpect(status().isUnauthorized());

        verify(postService, never()).createPostWithActivity(any(), any());
    }
}
