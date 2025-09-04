package com.oru.cosmit.courses.service;

import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.courses.entity.*;
import com.oru.cosmit.courses.repository.CourseRepository;
import com.oru.cosmit.courses.repository.CourseCommentRepository;
import com.oru.cosmit.auth.repository.UserRepository;
import com.oru.cosmit.courses.dto.*;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import java.util.stream.Collectors;
import java.sql.Timestamp;

@Service
public class CourseService {
    private final CourseRepository courseRepository;
    private final CourseCommentRepository commentRepository;
    private final UserRepository userRepository;

    public CourseService(CourseRepository courseRepository,
                         CourseCommentRepository commentRepository,
                         UserRepository userRepository) {
        this.courseRepository = courseRepository;
        this.commentRepository = commentRepository;
        this.userRepository = userRepository;
    }

    // 코스 목록 조회 (N+1 최적화 + 캐싱 적용)
    @Cacheable(value = "courses", key = "#type ?: 'all'")
    public List<CourseResponseDTO> getCourses(String type) {
        List<Course> courses = courseRepository.findByTypeWithUserAndComments(type);
        return courses.stream().map(CourseResponseDTO::new).collect(Collectors.toList());
    }

    // 특정 코스 조회 (N+1 최적화 + 캐싱 적용)
    @Cacheable(value = "course", key = "#id")
    public CourseResponseDTO getCourseById(Long id) {
        Course course = courseRepository.findByIdWithUserAndComments(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        return new CourseResponseDTO(course);
    }

    @Cacheable(value = "courseComments", key = "#courseId")
    public List<CourseCommentResponseDTO> getCommentsByCourseId(Long courseId) {
        return commentRepository.findByCourseId(courseId).stream()
                .map(CourseCommentResponseDTO::new).collect(Collectors.toList());
    }

    @CacheEvict(value = {"courseComments", "course"}, key = "#dto.courseId")
    public void createComment(CreateCourseCommentRequestDTO dto, UserEntity user) {
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        CourseComment comment = new CourseComment();
        comment.setContent(dto.getContent());
        comment.setUser(user); // 인증된 사용자 할당
        comment.setCourse(course);
        comment.setCreatedAt(LocalDateTime.now());
        commentRepository.save(comment);
    }
}