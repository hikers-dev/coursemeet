import axios from 'axios';

const TOKEN_URL = 'http://43.201.36.78:8080';

const x_www_form_header = {'Content-Type': 'application/x-www-form-urlencoded'};
const json_header = {'Content-Type': 'application/json'};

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
    ? axios.get(`${TOKEN_URL}/api/courses`, {
        params: {type},
        headers: x_www_form_header,
      })
    : axios.get(`${TOKEN_URL}/api/courses`, {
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
  axios.get(`${TOKEN_URL}/api/courses/${id}`, {
    headers: x_www_form_header,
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
