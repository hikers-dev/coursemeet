-- 1. 사용자 데이터 (users 테이블)
INSERT INTO users (name, email, agreed_terms_at, agreed_privacy_at, agreed_marketing_at, created_at, role, is_deleted) VALUES
('김철수', 'kim@test.com', NOW(), NOW(), NOW(), NOW(), 'USER', false),
('이영희', 'lee@test.com', NOW(), NOW(), NOW(), NOW(), 'USER', false),
('박민수', 'park@test.com', NOW(), NOW(), NOW(), NOW(), 'USER', false),
('최지영', 'choi@test.com', NOW(), NOW(), NOW(), NOW(), 'USER', false),
('정현우', 'jung@test.com', NOW(), NOW(), NOW(), NOW(), 'USER', false);

-- 2. 코스 데이터 (courses 테이블)
INSERT INTO courses (user_id, name, type, distance, altitude, description, level, route, bbox, created_at) VALUES
(1, '한강공원 러닝 코스', 'running', 5000.0, 15.5, '한강변을 따라가는 러닝 코스입니다.', 'medium', 
 ST_GeomFromText('LINESTRING(126.961375 35.968716, 126.961620 35.968728, 126.961865 35.968716, 126.961977 35.968720)', 4326),
 ST_GeomFromText('POLYGON((126.961375 35.968716, 126.961977 35.968720, 126.961977 35.968728, 126.961375 35.968728, 126.961375 35.968716))', 4326),
 NOW()),

(1, '북한산 등산 코스', 'hiking', 3000.0, 836.5, '북한산 정상까지의 등산 코스입니다.', 'hard',
 ST_GeomFromText('LINESTRING(126.958706 35.963561, 126.958630 35.963565, 126.958554 35.963394, 126.958506 35.963197)', 4326),
 ST_GeomFromText('POLYGON((126.958506 35.963197, 126.958706 35.963561, 126.958706 35.963565, 126.958506 35.963394, 126.958506 35.963197))', 4326),
 NOW()),

(2, '올림픽공원 걷기 코스', 'walking', 2000.0, 8.2, '올림픽공원 내부 걷기 코스입니다.', 'easy',
 ST_GeomFromText('LINESTRING(127.131592 37.516572, 127.131800 37.516800, 127.132000 37.517000, 127.132200 37.517200)', 4326),
 ST_GeomFromText('POLYGON((127.131592 37.516572, 127.132200 37.517200, 127.132200 37.517000, 127.131592 37.516800, 127.131592 37.516572))', 4326),
 NOW()),

(3, '남산타워 등산 코스', 'hiking', 1500.0, 262.0, '남산타워까지의 등산 코스입니다.', 'medium',
 ST_GeomFromText('LINESTRING(126.988205 37.551169, 126.988400 37.551300, 126.988600 37.551500, 126.988800 37.551700)', 4326),
 ST_GeomFromText('POLYGON((126.988205 37.551169, 126.988800 37.551700, 126.988800 37.551500, 126.988205 37.551300, 126.988205 37.551169))', 4326),
 NOW()),

(4, '여의도 한강공원 러닝', 'running', 8000.0, 12.0, '여의도 한강공원 러닝 코스입니다.', 'hard',
 ST_GeomFromText('LINESTRING(126.933361 37.527369, 126.933600 37.527500, 126.933800 37.527700, 126.934000 37.527900)', 4326),
 ST_GeomFromText('POLYGON((126.933361 37.527369, 126.934000 37.527900, 126.934000 37.527700, 126.933361 37.527500, 126.933361 37.527369))', 4326),
 NOW());

-- 3. 코스 댓글 데이터 (course_comments 테이블)
INSERT INTO course_comments (course_id, user_id, content, created_at) VALUES
(1, 2, '정말 좋은 러닝 코스네요! 다음에 또 와야겠어요.', NOW()),
(1, 3, '한강 뷰가 정말 예뻐요. 추천합니다!', NOW()),
(2, 1, '등산하기 좋은 코스입니다. 체력 단련에 딱이에요.', NOW()),
(2, 4, '경사가 있어서 조금 힘들었지만 뷰가 최고예요!', NOW()),
(3, 5, '가족들과 함께 걷기 좋은 코스입니다.', NOW()),
(4, 2, '남산타워 전망이 정말 멋져요!', NOW()),
(5, 3, '여의도 러닝 코스 중에서 최고입니다!', NOW());

-- 4. 활동 로그 데이터 (activity 테이블)
INSERT INTO activity (user_id, activity_type, distance, duration, average_speed, calorie, altitude, started_at, route) VALUES
(1, 'running', 5000.0, 1800, 10.0, 450, 15.5, NOW() - INTERVAL '2 hours', 
 ST_GeomFromText('LINESTRING(126.961375 35.968716, 126.961620 35.968728, 126.961865 35.968716)', 4326)),

(2, 'walking', 2000.0, 2400, 3.0, 120, 8.2, NOW() - INTERVAL '1 hour', 
 ST_GeomFromText('LINESTRING(127.131592 37.516572, 127.131800 37.516800, 127.132000 37.517000)', 4326)),

(3, 'hiking', 3000.0, 3600, 3.0, 300, 836.5, NOW() - INTERVAL '3 hours', 
 ST_GeomFromText('LINESTRING(126.958706 35.963561, 126.958630 35.963565, 126.958554 35.963394)', 4326)),

(4, 'running', 8000.0, 2880, 10.0, 720, 12.0, NOW() - INTERVAL '4 hours', 
 ST_GeomFromText('LINESTRING(126.933361 37.527369, 126.933600 37.527500, 126.933800 37.527700)', 4326)),

(5, 'hiking', 1500.0, 1800, 3.0, 150, 262.0, NOW() - INTERVAL '5 hours', 
 ST_GeomFromText('LINESTRING(126.988205 37.551169, 126.988400 37.551300, 126.988600 37.551500)', 4326));

-- 5. 게시글 데이터 (post 테이블)
INSERT INTO post (user_id, activity_log_id, title, content, created_at, deleted_at) VALUES
(1, 1, '한강 러닝 후기', '오늘 한강에서 러닝했는데 정말 좋았어요! 5km를 18분에 완주했습니다.', NOW(), NULL),
(2, 2, '올림픽공원 걷기', '가족들과 함께 올림픽공원을 걸었어요. 정말 평화로웠습니다.', NOW(), NULL),
(3, 3, '북한산 등산 성공!', '드디어 북한산 정상에 도달했습니다! 정말 힘들었지만 보람찼어요.', NOW(), NULL),
(4, 4, '여의도 러닝', '여의도 한강공원에서 8km 러닝 완료! 다음 목표는 10km입니다.', NOW(), NULL),
(5, 5, '남산타워 등산', '남산타워까지 등산했어요. 서울 전경이 정말 아름다웠습니다.', NOW(), NULL);

-- 6. 댓글 데이터 (comment 테이블)
INSERT INTO comment (post_id, user_id, content, created_at, deleted_at) VALUES
(1, 2, '정말 대단하세요! 저도 한번 도전해보고 싶어요.', NOW(), NULL),
(1, 3, '한강 러닝은 정말 최고죠!', NOW(), NULL),
(2, 1, '올림픽공원은 정말 좋은 곳이에요.', NOW(), NULL),
(3, 4, '북한산 등산 축하드려요!', NOW(), NULL),
(3, 5, '정말 대단하세요!', NOW(), NULL),
(4, 1, '8km 대단해요! 저도 도전해보고 싶어요.', NOW(), NULL),
(5, 2, '남산타워 전망이 정말 멋져요!', NOW(), NULL);

-- 7. 리프레시 토큰 데이터 (refresh_token 테이블)
INSERT INTO refresh_token (refresh_token, user_id, expires_at) VALUES
('refresh_token_1', 1, NOW() + INTERVAL '30 days'),
('refresh_token_2', 2, NOW() + INTERVAL '30 days'),
('refresh_token_3', 3, NOW() + INTERVAL '30 days'),
('refresh_token_4', 4, NOW() + INTERVAL '30 days'),
('refresh_token_5', 5, NOW() + INTERVAL '30 days');
