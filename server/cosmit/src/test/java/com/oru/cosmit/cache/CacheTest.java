package com.oru.cosmit.cache;

import com.oru.cosmit.courses.service.CourseService;
import com.oru.cosmit.courses.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.cache.CacheManager;
import org.springframework.test.context.ActiveProfiles;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("test")
public class CacheTest {

    @Autowired
    private CourseService courseService;

    @Autowired
    private UserService userService;

    @Autowired
    private CacheManager cacheManager;

    @Test
    void testCacheConfiguration() {
        // 캐시 매니저가 제대로 설정되었는지 확인
        assertNotNull(cacheManager);
        
        // 예상되는 캐시들이 존재하는지 확인
        assertTrue(cacheManager.getCache("courses") != null);
        assertTrue(cacheManager.getCache("course") != null);
        assertTrue(cacheManager.getCache("courseComments") != null);
        assertTrue(cacheManager.getCache("users") != null);
        assertTrue(cacheManager.getCache("posts") != null);
        assertTrue(cacheManager.getCache("comments") != null);
    }

    @Test
    void testCacheNames() {
        // 등록된 캐시 이름들 출력
        System.out.println("등록된 캐시들:");
        cacheManager.getCacheNames().forEach(System.out::println);
        
        // 예상되는 캐시들이 모두 등록되었는지 확인
        assertTrue(cacheManager.getCacheNames().contains("courses"));
        assertTrue(cacheManager.getCacheNames().contains("course"));
        assertTrue(cacheManager.getCacheNames().contains("courseComments"));
        assertTrue(cacheManager.getCacheNames().contains("users"));
        assertTrue(cacheManager.getCacheNames().contains("posts"));
        assertTrue(cacheManager.getCacheNames().contains("comments"));
    }
}
