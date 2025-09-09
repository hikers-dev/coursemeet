import axios from 'axios';

const TOKEN_URL = 'https://course-meet.com';

const x_www_form_header = {'Content-Type': 'application/x-www-form-urlencoded'};
const json_header = {'Content-Type': 'application/json'};

// region 로그인 관련 api

/**
 * 이메일과 닉네임으로 카카오 로그인
 * * /api/auth/kakao
 *
 * @param {string} email 이메일
 * @param {string} nickname 닉네임
 * @returns {Promise<string>} "카카오 기본 정보 저장 완료. 추가 정보를 입력해주세요."
 */
export const postKakaoLogin = (email, nickname) =>
  axios.post(
    `${TOKEN_URL}/api/auth/kakao`,
    {
      email,
      nickname,
    },
    {
      headers: json_header,
    },
  );

/**
 * 카카오 로그인 후 추가 정보 입력
 * * /api/auth/kakao/signup
 *
 * @param {string} name 이름
 * @param {string} email 이메일
 * @param {'male' | 'female'} [gender] 성별
 * @param {string} [birth] 생년월일
 * @param {number} [height] 키
 * @param {number} [weight] 체중
 * @param {Date} [agreedTermsAt] 이용약관 동의 시간
 * @param {Date} [agreedPrivacyAt] 개인정보 처리 동의 시간
 * @param {Date} [agreedMarketingAt] 마케팅 정보 동의 시간
 * @returns {Promise<{token: string, email: string, nickname: string}>} {token: jwt, email: 이메일, nickname: 닉네임}
 */
export const postSignUp = (
  name,
  email,
  gender = 'male',
  birth = '1999-01-01',
  height = 175.0,
  weight = 70.2,
  agreedTermsAt = new Date(),
  agreedPrivacyAt = new Date(),
  agreedMarketingAt = new Date(),
) =>
  axios.post(
    `${TOKEN_URL}/api/auth/kakao/signup`,
    {
      name,
      email,
      gender,
      birth,
      height,
      weight,
      agreedTermsAt,
      agreedPrivacyAt,
      agreedMarketingAt,
    },
    {
      headers: json_header,
    },
  );

/**
 * 이메일로 로그인
 * * /api/auth/kakao/login
 *
 * @param {string} email 이메일
 * @returns {Promise<{token: string, email: string, nickname: string}>} {token: jwt, email: 이메일, nickname: 닉네임}
 */
export const postLogin = email =>
  axios.post(
    `${TOKEN_URL}/api/auth/kakao/login`,
    {
      email,
    },
    {
      headers: json_header,
    },
  );

/**
 * // NOTE: 작동하는지 모르겠음
 * 회원 탈퇴
 * * /api/auth/withdraw
 *
 * @param {string} jwt jwt
 * @returns {Promise<void>}
 */
export const delWithdraw = jwt =>
  axios.delete(`${TOKEN_URL}/api/auth/withdraw`, {
    headers: {
      Authorization: `Bearer ${jwt}`,
      'Content-Type': 'application/json',
    },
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
