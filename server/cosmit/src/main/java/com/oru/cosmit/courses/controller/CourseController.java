package com.oru.cosmit.courses.controller;

import com.oru.cosmit.courses.dto.CourseCommentResponseDTO;
import com.oru.cosmit.courses.dto.CourseResponseDTO;
import com.oru.cosmit.courses.dto.CreateCourseCommentRequestDTO;
import com.oru.cosmit.courses.service.CourseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CourseController {
    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping("/courses")
    public List<CourseResponseDTO> getCourses(@RequestParam(required = false) String type) {
        return courseService.getCourses(type);
    }

    @GetMapping("/courses/{id}")
    public CourseResponseDTO getCourseById(@PathVariable Long id) {
        return courseService.getCourseById(id);
    }

    @GetMapping("/courses/{id}/comments")
    public List<CourseCommentResponseDTO> getCommentsByCourseId(@PathVariable Long id) {
        return courseService.getCommentsByCourseId(id);
    }

    @PostMapping("/comments")
    public ResponseEntity<?> createComment(@RequestBody CreateCourseCommentRequestDTO dto) {
        courseService.createComment(dto);
        return ResponseEntity.ok().build();
    }
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("OK");
    }
}
