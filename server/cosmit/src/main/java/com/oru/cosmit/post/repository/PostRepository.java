package com.oru.cosmit.post.repository;

import com.oru.cosmit.post.entity.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    /**
     * 개별 게시글 조회
     */
    @Query("""
    SELECT p FROM Post p
    JOIN FETCH p.user
    LEFT JOIN FETCH p.activityLog
    WHERE p.id = :postId AND p.deletedAt IS NULL
""")
    Optional<Post> findDetailById(@Param("postId") Long postId);
    /**
     * 개별 게시글 댓글 개수 조회
     */
    @Query("SELECT COUNT(c.id) FROM Comment c WHERE c.post.id = :postId And c.deletedAt is NULL")
    int countComments(@Param("postId") Long postId);
    /**
     * 댓글 개수 조회 (게시글 여러 개)
     */
    @Query("""
    SELECT p.id AS postId, COUNT(c) AS commentCount
    FROM Post p
    LEFT JOIN Comment c ON c.post.id = p.id
    WHERE p.id IN :postIds
    AND c.deletedAt IS NULL
    GROUP BY p.id
""")
    List<CommentCountProjection> getCommentCounts(@Param("postIds") List<Long> postIds);

    /**
     * 전체 게시글 목록 조회 (N+1 쿼리 최적화)
     * @return 삭제되지 않은 모든 게시글 목록 (최신순)
     */
    @Query("SELECT p FROM Post p " +
           "JOIN FETCH p.user " +
           "LEFT JOIN FETCH p.activityLog " +
           "WHERE p.deletedAt IS NULL " +
           "ORDER BY p.createdAt DESC")
    List<Post> findAllWithUserAndActivityLog();

    /**
     * 페이징을 위한 전체 게시글 목록 조회 (N+1 쿼리 최적화)
     * @param pageable 페이징 정보
     * @return 삭제되지 않은 게시글 페이지 (최신순)
     */
    @Query("SELECT p FROM Post p " +
           "JOIN FETCH p.user " +
           "JOIN FETCH p.activityLog " +
           "WHERE p.deletedAt IS NULL " +
           "ORDER BY p.createdAt DESC")
    Page<Post> findAllWithUserAndActivityLog(Pageable pageable);

    /**
     * 특정 사용자의 게시글 목록 조회 (N+1 쿼리 최적화)
     * @param userId 조회할 사용자 ID
     * @return 해당 사용자의 삭제되지 않은 게시글 목록 (최신순)
     */
    @Query("SELECT p FROM Post p " +
           "JOIN FETCH p.user " +
           "JOIN FETCH p.activityLog " +
           "WHERE p.user.id = :userId AND p.deletedAt IS NULL " +
           "ORDER BY p.createdAt DESC")
    List<Post> findByUserIdWithUserAndActivityLog(@Param("userId") Long userId);

    /**
     * 페이징을 위한 특정 사용자 게시글 목록 조회 (N+1 쿼리 최적화)
     * @param userId 조회할 사용자 ID
     * @param pageable 페이징 정보
     * @return 해당 사용자의 삭제되지 않은 게시글 페이지 (최신순)
     */
    @Query("SELECT p FROM Post p " +
           "JOIN FETCH p.user " +
           "JOIN FETCH p.activityLog " +
           "WHERE p.user.id = :userId AND p.deletedAt IS NULL " +
           "ORDER BY p.createdAt DESC")
    Page<Post> findByUserIdWithUserAndActivityLog(@Param("userId") Long userId, Pageable pageable);

    /**
     * 페이징 최적화를 위한 네이티브 쿼리 (COUNT 쿼리 분리)
     * @param pageable 페이징 정보
     * @return 삭제되지 않은 게시글 페이지 (최신순)
     */
    @Query(value = "SELECT p.* FROM post p " +
           "WHERE p.deleted_at IS NULL " +
           "ORDER BY p.created_at DESC",
           countQuery = "SELECT COUNT(*) FROM post p WHERE p.deleted_at IS NULL",
           nativeQuery = true)
    Page<Post> findAllWithPaging(Pageable pageable);

    /**
     * 삭제되지 않은 게시글 페이징 조회 (기존 메서드)
     * @param pageable 페이징 정보
     * @return 삭제되지 않은 게시글 페이지
     */
    Page<Post> findByDeletedAtIsNull(Pageable pageable);

    /**
     * 특정 사용자의 삭제되지 않은 게시글 페이징 조회 (기존 메서드)
     * @param userId 조회할 사용자 ID
     * @param pageable 페이징 정보
     * @return 해당 사용자의 삭제되지 않은 게시글 페이지
     */
    Page<Post> findByUserIdAndDeletedAtIsNull(Long userId, Pageable pageable);
}
