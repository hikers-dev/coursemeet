package com.oru.cosmit.courses.service;

import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.courses.entity.*;
import com.oru.cosmit.courses.repository.CourseRepository;
import com.oru.cosmit.courses.repository.CourseCommentRepository;
import com.oru.cosmit.auth.repository.UserRepository;
import com.oru.cosmit.courses.dto.*;
import java.util.List;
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

    public List<CourseResponseDTO> getCourses(String type) {
        List<Course> courses = (type == null) ?
                courseRepository.findAll() :
                courseRepository.findByType(type);
        return courses.stream().map(CourseResponseDTO::new).collect(Collectors.toList());
    }

    public CourseResponseDTO getCourseById(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        return new CourseResponseDTO(course);
    }

    public List<CourseCommentResponseDTO> getCommentsByCourseId(Long courseId) {
        return commentRepository.findByCourseId(courseId).stream()
                .map(CourseCommentResponseDTO::new).collect(Collectors.toList());
    }

    public void createComment(CreateCourseCommentRequestDTO dto) {
        UserEntity user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        CourseComment comment = new CourseComment();
        comment.setContent(dto.getContent());
        comment.setUser(user);
        comment.setCourse(course);
        comment.setCreatedAt(new Timestamp(System.currentTimeMillis()));
        commentRepository.save(comment);
    }
}