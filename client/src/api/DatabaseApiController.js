import axios from 'axios';

import {userInfoStore} from '@src/store/UserInfoStore';

const TOKEN_URL = 'https://course-meet.com/api';

const x_www_form_header = {'Content-Type': 'application/x-www-form-urlencoded'};
const json_header = {'Content-Type': 'application/json'};
const jwt_header = () => {
  const accessToken = userInfoStore.getState().accessToken;
  return {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  };
};
// region 회원 관리 api
export const getUserById = id =>
  axios.get(`${TOKEN_URL}/users/${id}`, {
    headers: jwt_header(),
  });

// endregion

// region 토큰 관리 api

/**
 * 토큰 갱신
 * 자동 로그인
 *
 * @param {string} refreshToken jwt
 */
export const updateToken = refreshToken =>
  axios.post(
    `${TOKEN_URL}/auth/refresh`,
    {
      refreshToken,
    },
    {
      headers: json_header,
    },
  );

// endregion

// region 카카오 로그인 api

/**
 * 이메일로 로그인
 *
 * @param {string} email 이메일
 */
export const postLogin = email =>
  axios.post(
    `${TOKEN_URL}/auth/kakao/login`,
    {
      email,
    },
    {
      headers: json_header,
    },
  );

/**
 * 1차 이메일 회원가입
 *
 * @param {string} email 이메일
 */
export const postKakaoLogin = email =>
  axios.post(
    `${TOKEN_URL}/auth/kakao`,
    {
      email,
    },
    {
      headers: json_header,
    },
  );

/**
 * 닉네임 중복 확인
 *
 * @param {string} nickname 닉네임
 */
export const postNicknameDuplicate = nickname =>
  axios.post(
    `${TOKEN_URL}/auth/check-nickname`,
    {
      nickname,
    },
    {
      headers: json_header,
    },
  );

/**
 * 2차 추가정보 회원가입
 *
 * @param {string} email 이메일
 * @param {string} name 이름
 * @param {string} [phoneNumber] 전화번호
 * @param {string} [birth] 생년월일
 * @param {number} [age] 나이
 * @param {number} [height] 키
 * @param {number} [weight] 체중
 * @param {'남성' | '여성'} [gender] 성별
 */
export const postSignUp = (
  email,
  name,
  phoneNumber = '010-0000-0000',
  birth = '1999-01-01',
  age = 25,
  height = 175.0,
  weight = 70.2,
  gender = '남성',
) =>
  axios.post(
    `${TOKEN_URL}/auth/kakao/signup`,
    {
      email,
      name,
      phoneNumber,
      birth,
      age,
      height,
      weight,
      gender,
    },
    {
      headers: json_header,
    },
  );

/**
 * 로그아웃
 */
export const postLogout = () =>
  axios.post(
    `${TOKEN_URL}/auth/logout`,
    {},
    {
      headers: jwt_header(),
    },
  );

/**
 * 회원 탈퇴
 */
export const delWithdraw = () =>
  axios.delete(`${TOKEN_URL}/auth/withdraw`, {
    headers: jwt_header(),
  });

// endregion

// region 코스 관련 api

/**
 * 코스 타입에 따른 코스 리스트 조회
 
 * @param {'walking' | 'running' | 'hiking'} [type] 코스 타입
 * @returns {Array<{
 * id: number,
 * name: string,
 * type: string,
 * distance: number,
 * altitude: number,
 * description: string,
 * level: string,
 * createdAt: LocalDateTime,
 * route: string,
 * bbox: string,
 * }>} 코스 리스트
 */
export const getCourses = type =>
  type
    ? axios.get(`${TOKEN_URL}/courses`, {
        params: {type},
        headers: x_www_form_header,
      })
    : axios.get(`${TOKEN_URL}/courses`, {
        headers: x_www_form_header,
      });

/**
 * 코스 ID에 따른 코스 조회
 *
 * @param {number} id 코스 ID
 * @returns {{
 * id: number,
 * name: string,
 * type: string,
 * distance: number,
 * altitude: number,
 * description: string,
 * level: string,
 * createdAt: LocalDateTime,
 * route: string,
 * bbox: string,
 * }} 코스 정보
 */
export const getCourseById = id =>
  axios.get(`${TOKEN_URL}/courses/${id}`, {
    headers: x_www_form_header,
  });

// endregion
// region 게시글 api

/**
 * 게시글 삭제
 *
 * @param {number} postId 게시글 ID
 */
export const delPost = postId =>
  axios.delete(`${TOKEN_URL}/posts`, {params: {postId}, headers: jwt_header()});

/**
 * 전체 게시글 목록 조회
 *
 * @param {number} [page] 페이지
 */
export const getAllPosts = (page = 0) =>
  axios.get(`${TOKEN_URL}/posts`, {
    params: {page},
  });

/**
 * 사용자별 게시글 목록 조회
 *
 * @param {number} userId 유저ID
 * @param {number} [page] 페이지
 */
export const getPost = (userId, page = 0) =>
  axios.get(`${TOKEN_URL}/posts/user/${userId}`, {
    // params: {page},
    headers: jwt_header(),
  });

// endregion
// region 댓글 관련 api

// NOTE: id가 뭔지 잘 모르겠음
/**
 * 코스 ID에 따른 코스 댓글 조회
 *
 * @param {number} id 코스 ID
 * @returns {Array<{
 * id: number,
 * content: string,
 * createdAt: LocalDateTime,
 * userNickname: string
 * }>} 코스 댓글 리스트
 */
export const getCourseComments = id =>
  axios.get(`${TOKEN_URL}/api/courses/${id}/comments`, {
    headers: x_www_form_header,
  });

// NOTE: userId가 뭔지 정확하게 모르겠음 왜 number지?
/**
 * 코스 ID에 따른 코스 댓글 작성
 *
 * @param {number} userId 사용자 ID
 * @param {number} courseId 코스 ID
 * @param {string} content 댓글 내용
 */
export const postCourseComment = (userId, courseId, content) =>
  axios.post(
    `${TOKEN_URL}/api/comments`,
    {userId, courseId, content},
    {
      headers: x_www_form_header,
    },
  );

// endregion

// region 운동 기록 관련 api
/**
 * 운동 기록 저장
 *
 * @param {string} activityType 운동 타입
 * @param {string} startAt 운동 시작 시간(사실 종료시간임)
 * @param {number} duration 운동 시간(초)
 * @param {number} averageSpeed 평균 속도
 * @param {number} distance 거리
 * @param {number} calorie 칼로리
 * @param {number} altitude 고도
 * @param {string} routeGeoJson 운동 경로 GeoJson
 */
export const postActivitiySave = (
  activityType,
  time,
  duration,
  averageSpeed,
  distance,
  calorie,
  altitude,
  routeGeoJson,
) =>
  axios.post(
    `${TOKEN_URL}/activities`,
    {
      activityType: activityType,
      startedAt: time,
      duration: duration,
      averageSpeed: averageSpeed,
      distance: distance,
      calorie: calorie,
      altitude: altitude,
      routeGeoJson: routeGeoJson,
    },
    {
      headers: jwt_header(),
    },
  );

/**
 *
 * @param {number} userId
 * @param {number} activityId
 */
export const getActivityByUserIdAndActivityId = (userId, activityId) =>
  axios.get(`${TOKEN_URL}/activities/user/${userId}/activity/${activityId}`, {
    headers: jwt_header(),
  });

// 주간 리포트 api
export const getWeeklyReport = () =>
  axios.get(`${TOKEN_URL}/activities/weekly-report`, {
    headers: jwt_header(),
  });
// endregion

// region 게시글 관련 api
// react-query 이용시 하나의 객체로 받기 위함
export const postActivitiyWithPost = payload =>
  axios.post(
    `${TOKEN_URL}/posts/with-activityPost`,
    {
      title: payload.title,
      content: payload.content,
      activityType: payload.activityType,
      startedAt: payload.time,
      duration: payload.duration,
      averageSpeed: payload.averageSpeed,
      distance: payload.distance,
      calorie: payload.calorie,
      routeWKT: payload.routeWKT,
      altitude: payload.altitude,
    },
    {
      headers: jwt_header(),
    },
  );

export const getPosts = page =>
  page
    ? axios.get(`${TOKEN_URL}/posts`, {
        params: {page},
        headers: x_www_form_header,
      })
    : axios.get(`${TOKEN_URL}/posts`, {
        headers: x_www_form_header,
      });

export const getPostByUserId = userId =>
  axios.get(`${TOKEN_URL}/posts/user/${userId}`, {
    headers: jwt_header(),
  });
// endregion
