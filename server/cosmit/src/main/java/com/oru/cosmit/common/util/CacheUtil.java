//package com.oru.cosmit.common.util;
//
//import lombok.RequiredArgsConstructor;
//import lombok.extern.slf4j.Slf4j;
//import org.springframework.cache.CacheManager;
//import org.springframework.stereotype.Component;
//
///**
// * 캐시 관리를 위한 유틸리티 클래스
// */
//@Component
//@RequiredArgsConstructor
//@Slf4j
//public class CacheUtil {
//
//    private final CacheManager cacheManager;
//
//    /**
//     * 모든 캐시를 초기화합니다.
//     */
//    public void clearAllCaches() {
//        cacheManager.getCacheNames()
//                .forEach(cacheName -> {
//                    cacheManager.getCache(cacheName).clear();
//                    log.info("캐시 초기화 완료: {}", cacheName);
//                });
//    }
//
//    /**
//     * 특정 캐시를 초기화합니다.
//     * @param cacheName 초기화할 캐시 이름
//     */
//    public void clearCache(String cacheName) {
//        var cache = cacheManager.getCache(cacheName);
//        if (cache != null) {
//            cache.clear();
//            log.info("캐시 초기화 완료: {}", cacheName);
//        } else {
//            log.warn("캐시를 찾을 수 없습니다: {}", cacheName);
//        }
//    }
//
//    /**
//     * 캐시 통계 정보를 로깅합니다.
//     */
//    public void logCacheStats() {
//        log.info("=== 캐시 통계 ===");
//        cacheManager.getCacheNames()
//                .forEach(cacheName -> {
//                    var cache = cacheManager.getCache(cacheName);
//                    log.info("캐시: {}", cacheName);
//                });
//        log.info("================");
//    }
//}
