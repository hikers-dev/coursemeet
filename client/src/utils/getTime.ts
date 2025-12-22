/* 시간 포맷 함수 (초 단위 입력)
 @param {number} time - 시간 (초 단위)
 @returns {string} - 포맷된 시간 문자열
 예시:
 3661 -> "1h 1m 1s"
 61   -> "1m 1s"
 45   -> "45s"
*/

export const getTime = (time: number): string => {
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;
  if (hours === 0 && minutes === 0) {
    return `${seconds}s`;
  }
  if (hours === 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${hours}h ${minutes}m ${seconds}s`;
};
