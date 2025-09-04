package com.oru.cosmit.courses.repository;

import com.oru.cosmit.courses.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    
    // 코스 목록 조회 (N+1 최적화)
    @Query("SELECT c FROM Course c " +
           "JOIN FETCH c.user " +
           "LEFT JOIN FETCH c.comments " +
           "WHERE (:type IS NULL OR c.type = :type)")
    List<Course> findByTypeWithUserAndComments(@Param("type") String type);
    
    // 특정 코스 조회 (N+1 최적화)
    @Query("SELECT c FROM Course c " +
           "JOIN FETCH c.user " +
           "LEFT JOIN FETCH c.comments " +
           "WHERE c.id = :id")
    Optional<Course> findByIdWithUserAndComments(@Param("id") Long id);
    
    // 기존 메서드들 (하위 호환성 유지)
    List<Course> findByType(String type);
    Optional<Course> findById(Long id);
}