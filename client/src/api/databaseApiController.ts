import axios, {AxiosRequestConfig, AxiosResponse} from 'axios';

import {userInfoStore} from '@src/store/userInfoStore';
import {EXERCISE_MODE, ExerciseType} from '@src/constants/constants';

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

type ServerResponse<T> = {
  success: boolean;
  data: T;
  message: string;
  timestamp: string;
  errorCode: string;
};

const api = {
  // post: <T>(url: string, data: T) => axios.post(url, data, {headers: jwt_header()}),
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    axios.get<ServerResponse<T>>(url, config),
};

// region 게시글 api ------------------------------------

/**
 * 게시글 삭제
 */
export const delPost = (postId: number) =>
  axios.delete(`${TOKEN_URL}/posts`, {params: {postId}, headers: jwt_header()});

/**
 * 전체 게시글 목록 조회
 */
export const getPosts = (page: number = 0) =>
  api.get<FeedResponseType>(`${TOKEN_URL}/posts`, {
    params: {page},
    headers: x_www_form_header,
  });

/**
 * 단일 게시글 상세 조회
 */
export const getPostByPostId = (postId: number) =>
  api.get<SinglePostResponseType>(`${TOKEN_URL}/posts/${postId}`, {
    headers: x_www_form_header,
  });

/**
 * 사용자 ID에 따른 게시글 목록 조회
 */
export const getPostByUserId = (userId: number, page: number = 0) =>
  api.get<FeedResponseType>(`${TOKEN_URL}/posts/user/${userId}`, {
    params: {page},
    headers: jwt_header(),
  });

/**
 * 운동 기록 + 게시글 작성
 */
// react-query 이용시 하나의 객체로 받기 위함
export const postActivitiyWithPost = (payload: {
  title: string;
  content: string;
  // https://github.com/HyunJong00/CourseMeet/blob/5dfaeda46cc049b2a872b7cfb93f75c728ef7985/server/cosmit/src/main/java/com/oru/cosmit/post/dto/CreateActivityWithPostRequestDto.java#L25
  activityType: 'WALKING' | 'RUNNING' | 'CYCLING';
  time: string;
  duration: number;
  averageSpeed: number;
  distance: number;
  calorie: number;
  routeWKT: string;
  altitude: number;
}) =>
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

// endregion
// region 코스 댓글 api ------------------------------------

// NOTE: id가 뭔지 잘 모르겠음
/**
 * 코스 ID에 따른 코스 댓글 조회
 */
export const getCourseComments = (courseId: number) =>
  axios.get(`${TOKEN_URL}/api/courses/${courseId}/comments`, {
    headers: x_www_form_header,
  });

// NOTE: userId가 뭔지 정확하게 모르겠음 왜 number지?
/**
 * 코스 ID에 따른 코스 댓글 작성
 */
export const postCourseComment = (
  userId: number,
  courseId: number,
  content: string, // 댓글 내용
) =>
  axios.post(
    `${TOKEN_URL}/api/comments`,
    {userId, courseId, content},
    {
      headers: x_www_form_header,
    },
  );

// endregion
// region 게시글 댓글 api ------------------------------------

/**
 * 게시글 ID에 따른 게시글 댓글 조회
 */
export const getPostComments = (postId: number) =>
  axios.get(`${TOKEN_URL}/comments/posts/${postId}`, {
    headers: x_www_form_header,
  });

/**
 * 게시글 ID에 따른 게시글 댓글 작성
 */
export const postPostComment = (
  postId: number,
  content: string, // 댓글 내용
) =>
  axios.post(
    `${TOKEN_URL}/comments/posts/${postId}`,
    {content},
    {
      headers: jwt_header(),
    },
  );

/**
 * 게시글 댓글 삭제
 */
export const delPostComment = (commentId: number) =>
  axios.delete(`${TOKEN_URL}/comments/${commentId}`, {
    headers: jwt_header(),
  });

// endregion
// region 사용자 정보 api ------------------------------------

/**
 * 사용자 목록 조회 ( 관리자용 )
 */
const getUsers = () =>
  axios.get(`${TOKEN_URL}/users`, {
    headers: jwt_header(),
  });

/**
 * 사용자 ID에 따른 사용자 정보 조회
 */
export const getUserById = (id: number) =>
  axios.get(`${TOKEN_URL}/users/${id}`, {
    headers: jwt_header(),
  });

// endregion
// region 운동 기록 api ------------------------------------

/**
 * 운동 기록 저장
 *
 * @param {string} activityType 운동 타입
 * @param {string} time 운동 시작 시간(사실 종료시간임)
 * @param {number} duration 운동 시간(초)
 * @param {number} averageSpeed 평균 속도
 * @param {number} distance 거리
 * @param {number} calorie 칼로리
 * @param {number} altitude 고도
 * @param {string} routeGeoJson 운동 경로 GeoJson
 */
export const postActivitiySave = (
  activityType: string,
  time: string,
  duration: number,
  averageSpeed: number,
  distance: number,
  calorie: number,
  altitude: number,
  routeGeoJson: string,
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
 * 사용자 ID와 운동 ID에 따른 운동 기록 조회
 */
export const getActivityByUserIdAndActivityId = (
  userId: number,
  activityId: number,
) =>
  axios.get(`${TOKEN_URL}/activities/user/${userId}/activity/${activityId}`, {
    headers: jwt_header(),
  });

/**
 * 주간 리포트 api
 */
export const getWeeklyReport = () =>
  axios.get(`${TOKEN_URL}/activities/weekly-report`, {
    headers: jwt_header(),
  });

// endregion
// region 인증 api ------------------------------------

/**
 * 토큰 갱신,
 * 자동 로그인
 */
export const updateToken = (refreshToken: string) =>
  axios.post(
    `${TOKEN_URL}/auth/refresh`,
    {
      refreshToken,
    },
    {
      headers: json_header,
    },
  );

/**
 * 이메일로 로그인
 */
export const postLogin = (email: string) =>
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
 */
export const postKakaoLogin = (email: string) =>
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
 */
export const postNicknameDuplicate = (nickname: string) =>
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
 */
// TODO: 추후에 형식 지정 해주기 ( birth, height, weight )
export const postSignUp = (
  email: string,
  name: string,
  // phoneNumber: string = '010-0000-0000',
  birth: string = '1999-01-01', // (YYYY-MM-DD)
  // age: number = 25,
  height: number = 175.0, // (50.0~250.0)
  weight: number = 70.2, // (20.0~300.0)
  gender: '남성' | '여성' = '남성',
) =>
  axios.post(
    `${TOKEN_URL}/auth/kakao/signup`,
    {
      email,
      name,
      // phoneNumber,
      birth,
      // age,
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
// region 코스 api ------------------------------------

/**
 * 코스 타입에 따른 코스 리스트 조회
 */
export const getCourses = (type: ExerciseType) =>
  type == EXERCISE_MODE.ALL
    ? axios.get(`${TOKEN_URL}/courses`, {
        headers: x_www_form_header,
      })
    : axios.get(`${TOKEN_URL}/courses`, {
        params: {type},
        headers: x_www_form_header,
      });

/**
 * 코스 ID에 따른 코스 조회
 */
export const getCourseById = (id: number) =>
  axios.get(`${TOKEN_URL}/courses/${id}`, {
    headers: x_www_form_header,
  });

// endregion
