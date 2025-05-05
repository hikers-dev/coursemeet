CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE USERS (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    birth DATE,
    height INTEGER,
    weight INTEGER,
    gender TEXT CHECK (gender IN ('male','female','other')),
    nickname TEXT UNIQUE,
    email TEXT UNIQUE,
    phone_number TEXT UNIQUE,
    agreed_terms_at TIMESTAMP,
    agreed_privacy_at TIMESTAMP,
    agreed_marketing_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

CREATE TABLE regions (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    region GEOMETRY(POLYGON, 4326)
    );

CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES USERS(id),
    route GEOMETRY(LINESTRING, 4326),
    name TEXT,
    type TEXT CHECK (type IN ('walking','running','hiking')),
    distance NUMERIC(10, 2),
    altitude INTEGER,
    commit TEXT,
    zoom_level INTEGER,
    center_coordinates GEOMETRY(POINT, 4326),
    create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

CREATE TABLE course_regions (
    course_id INTEGER REFERENCES courses(id),
    region_id INTEGER REFERENCES regions(id),
    PRIMARY KEY (course_id, region_id)
    );


CREATE TABLE avatars (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES USERS(id) ON DELETE CASCADE,
    experience INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1
    );

INSERT INTO USERS (name, birth, height, weight, gender, nickname, email, phone_number, agreed_terms_at, agreed_privacy_at, agreed_marketing_at)
VALUES
('이현종', '2000-06-27', 170, 65, 'male', 'jong', 'hjong1010@naver.com','010-4232-1194', now(), now(), now()),
('최현우', '2000-01-12', 175, 75, 'male', '한우', 'aden112@naver.com','010-9206-2646', now(), now(), now())
;

INSERT INTO regions (name, region)
VALUES
('야탑동', ST_GeomFromText('POLYGON((127.123 37.123, 127.124 37.124, 127.125 37.123, 127.123 37.123))', 4326)),
('대장동', ST_GeomFromText('POLYGON((127.126 37.126, 127.127 37.127, 127.128 37.126, 127.126 37.126))', 4326))
;

INSERT INTO avatars (user_id)
VALUES
(1),
(2)
;

INSERT INTO courses (user_id, route, name, distance, altitude)
VALUES
(1, ST_GeomFromText('LINESTRING(127.123 37.123, 127.124 37.124)', 4326), 'Course 1', 5.0, 100),
(2, ST_GeomFromText('LINESTRING(127.126 37.126, 127.127 37.127)', 4326), 'Course 2', 10.0, 200)
;

INSERT INTO course_regions (course_id, region_id)
VALUES
(1, 1),
(2, 2)
;