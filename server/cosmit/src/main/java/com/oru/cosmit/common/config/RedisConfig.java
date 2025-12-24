//package com.oru.cosmit.common.config;
//
//import com.fasterxml.jackson.databind.ObjectMapper;
//import com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator;
//import com.fasterxml.jackson.databind.jsontype.PolymorphicTypeValidator;
//import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
//import org.springframework.cache.CacheManager;
//import org.springframework.cache.annotation.EnableCaching;
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.data.domain.Page;
//import org.springframework.data.domain.PageImpl;
//import org.springframework.data.redis.cache.RedisCacheConfiguration;
//import org.springframework.data.redis.cache.RedisCacheManager;
//import org.springframework.data.redis.connection.RedisConnectionFactory;
//import org.springframework.data.redis.core.RedisTemplate;
//import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
//import org.springframework.data.redis.serializer.RedisSerializationContext;
//import org.springframework.data.redis.serializer.StringRedisSerializer;
//
//import java.time.Duration;
//
//@Configuration
//@EnableCaching
//public class RedisConfig {
//
//    @Bean
//    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
//        RedisTemplate<String, Object> template = new RedisTemplate<>();
//        template.setConnectionFactory(connectionFactory);
//
//        // ObjectMapper 설정 (JavaTimeModule 포함 + 타입 정보 포함)
//        ObjectMapper mapper = createObjectMapper();
//
//        // Key 직렬화
//        template.setKeySerializer(new StringRedisSerializer());
//        template.setHashKeySerializer(new StringRedisSerializer());
//
//        // Value 직렬화 (타입 정보가 포함된 ObjectMapper 사용)
//        template.setValueSerializer(new GenericJackson2JsonRedisSerializer(mapper));
//        template.setHashValueSerializer(new GenericJackson2JsonRedisSerializer(mapper));
//
//        template.afterPropertiesSet();
//        return template;
//    }
//
//    @Bean
//    public CacheManager cacheManager(RedisConnectionFactory connectionFactory) {
//        // ObjectMapper 설정 (JavaTimeModule 포함 + 타입 정보 포함)
//        ObjectMapper mapper = createObjectMapper();
//
//        // 기본 캐시 설정
//        RedisCacheConfiguration defaultConfig = RedisCacheConfiguration.defaultCacheConfig()
//                .entryTtl(Duration.ofMinutes(30)) // 기본 30분
//                .serializeKeysWith(RedisSerializationContext.SerializationPair.fromSerializer(new StringRedisSerializer()))
//                .serializeValuesWith(RedisSerializationContext.SerializationPair.fromSerializer(new GenericJackson2JsonRedisSerializer(mapper)));
//
//        // 캐시별 TTL 설정
//        return RedisCacheManager.builder(connectionFactory)
//                .cacheDefaults(defaultConfig)
//                .withCacheConfiguration("courses",
//                    defaultConfig.entryTtl(Duration.ofMinutes(30))) // 코스 목록: 30분
//                .withCacheConfiguration("course",
//                    defaultConfig.entryTtl(Duration.ofHours(1))) // 특정 코스: 1시간
//                .withCacheConfiguration("courseComments",
//                    defaultConfig.entryTtl(Duration.ofMinutes(10))) // 코스 댓글: 10분
//                .withCacheConfiguration("users",
//                    defaultConfig.entryTtl(Duration.ofMinutes(15))) // 사용자 목록: 15분
//                .withCacheConfiguration("user",
//                    defaultConfig.entryTtl(Duration.ofMinutes(30))) // 개별 사용자: 30분
//                .withCacheConfiguration("posts",
//                    defaultConfig.entryTtl(Duration.ofMinutes(5))) // 게시글 목록: 5분
//                .withCacheConfiguration("post",
//                    defaultConfig.entryTtl(Duration.ofMinutes(10))) // 개별 게시글: 10분
//                .withCacheConfiguration("comments",
//                    defaultConfig.entryTtl(Duration.ofMinutes(5))) // 댓글 목록: 5분
//                .build();
//    }
//
//    /**
//     * 타입 정보를 포함하는 ObjectMapper 생성
//     * Page 객체 등이 Redis에서 역직렬화될 때 정확한 타입으로 복원되도록 함
//     */
//    private ObjectMapper createObjectMapper() {
//        ObjectMapper mapper = new ObjectMapper();
//        mapper.registerModule(new JavaTimeModule());
//
//        // 타입 정보를 포함하도록 설정 (Page 객체 역직렬화 문제 해결)
//        PolymorphicTypeValidator ptv = BasicPolymorphicTypeValidator.builder()
//                .allowIfSubType(Page.class)
//                .allowIfSubType(PageImpl.class)
//                .allowIfBaseType(Object.class)
//                .build();
//
//        mapper.activateDefaultTyping(ptv, ObjectMapper.DefaultTyping.NON_FINAL);
//
//        return mapper;
//    }
//}
