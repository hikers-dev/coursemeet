package com.oru.cosmit.post.service;

import com.oru.cosmit.activity.entity.ActivityLog;
import com.oru.cosmit.activity.repository.ActivityLogRepository;
import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.auth.enums.Role;
import com.oru.cosmit.post.dto.CreateActivityWithPostRequestDto;
import com.oru.cosmit.post.dto.PostListResponseDto;
import com.oru.cosmit.post.entity.Post;
import com.oru.cosmit.post.repository.PostRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PostServiceTest {

    @Mock
    private PostRepository postRepository;

    @Mock
    private ActivityLogRepository activityLogRepository;

    @InjectMocks
    private PostService postService;

    private UserEntity testUser;
    private Post testPost;
    private ActivityLog testActivityLog;
    private CreateActivityWithPostRequestDto createDto;

    @BeforeEach
    void setUp() {
        testUser = UserEntity.builder()
                .id(1L)
                .email("test@example.com")
                .name("테스트유저")
                .role(Role.USER)
                .isDeleted(false)
                .build();

        testActivityLog = ActivityLog.builder()
                .id(1L)
                .user(testUser)
                .activityType("RUNNING")
                .startedAt(LocalDateTime.now().minusHours(1))
                .duration(60)
                .averageSpeed(new BigDecimal("10.5"))
                .distance(new BigDecimal("5.0"))
                .calorie(300)
                .altitude(100)
                .build();

        testPost = Post.builder()
                .id(1L)
                .user(testUser)
                .activityLog(testActivityLog)
                .title("테스트 게시글")
                .content("테스트 내용")
                .createdAt(LocalDateTime.now())
                .build();

        createDto = new CreateActivityWithPostRequestDto();
        createDto.setTitle("테스트 게시글");
        createDto.setContent("테스트 내용");
        createDto.setActivityType("RUNNING");
        createDto.setStartedAt(LocalDateTime.now().minusHours(1));
        createDto.setDuration(60);
        createDto.setAverageSpeed(new BigDecimal("10.5"));
        createDto.setDistance(new BigDecimal("5.0"));
        createDto.setCalorie(300);
        createDto.setAltitude(100);
        createDto.setRouteWKT("LINESTRING(127.0 37.0, 127.1 37.1)");
    }

    @Test
    @DisplayName("운동기록 + 게시글 작성 - 성공")
    void createPostWithActivity_성공() {
        // Given
        when(activityLogRepository.save(any(ActivityLog.class)))
                .thenReturn(testActivityLog);
        when(postRepository.save(any(Post.class)))
                .thenReturn(testPost);

        // When & Then
        postService.createPostWithActivity(createDto, testUser);
    }

    @Test
    @DisplayName("운동기록 + 게시글 작성 - 잘못된 WKT 형식")
    void createPostWithActivity_잘못된WKT형식() {
        // Given
        createDto.setRouteWKT("INVALID_WKT_FORMAT");

        // When & Then
        assertThatThrownBy(() -> postService.createPostWithActivity(createDto, testUser))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Invalid WKT format");
    }

    @Test
    @DisplayName("전체 게시글 목록 조회 - 성공")
    void getAllPosts_성공() {
        // Given
        List<Post> posts = Arrays.asList(testPost);
        when(postRepository.findAllWithUserAndActivityLog())
                .thenReturn(posts);

        // When
        Page<PostListResponseDto> result = postService.getAllPosts(0);

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getTitle()).isEqualTo("테스트 게시글");
    }

    @Test
    @DisplayName("사용자별 게시글 목록 조회 - 성공")
    void getPostsByUser_성공() {
        // Given
        List<Post> posts = Arrays.asList(testPost);
        when(postRepository.findByUserIdWithUserAndActivityLog(1L))
                .thenReturn(posts);

        // When
        Page<PostListResponseDto> result = postService.getPostsByUser(1L, 0);

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getTitle()).isEqualTo("테스트 게시글");
    }

    @Test
    @DisplayName("게시글 삭제 - 성공")
    void deletePost_성공() {
        // Given
        when(postRepository.findById(1L))
                .thenReturn(Optional.of(testPost));
        when(postRepository.save(any(Post.class)))
                .thenReturn(testPost);

        // When & Then
        postService.deletePost(1L, testUser);
    }

    @Test
    @DisplayName("게시글 삭제 - 존재하지 않는 게시글")
    void deletePost_존재하지않는게시글() {
        // Given
        when(postRepository.findById(999L))
                .thenReturn(Optional.empty());

        // When & Then
        assertThatThrownBy(() -> postService.deletePost(999L, testUser))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("게시글이 존재하지 않습니다.");
    }

    @Test
    @DisplayName("게시글 삭제 - 권한 없음")
    void deletePost_권한없음() {
        // Given
        UserEntity otherUser = UserEntity.builder()
                .id(2L)
                .email("other@example.com")
                .name("다른유저")
                .role(Role.USER)
                .isDeleted(false)
                .build();

        when(postRepository.findById(1L))
                .thenReturn(Optional.of(testPost));

        // When & Then
        assertThatThrownBy(() -> postService.deletePost(1L, otherUser))
                .isInstanceOf(AccessDeniedException.class)
                .hasMessage("본인의 게시글만 삭제할 수 있습니다.");
    }
}
