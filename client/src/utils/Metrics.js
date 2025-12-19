// 페이스 계산 함수 (거리: km, 시간: 초)
/* @param {Object} prev - 이전 위치 정보 (위도, 경도, 타임스탬프)
 * @param {Object} curr - 현재 위치 정보 (위도, 경도, 타임스탬프)
 * @returns {string} - 페이스 문자열 (예: "5'30\"")
 */
// 페이스 계산 함수 (거리: km, 시간: 초)
export function calculatePace(distanceKm, durationSec) {
  if (distanceKm === 0 || durationSec === 0) return 0; // pace 불가
  return durationSec / distanceKm; // sec/km
}
// 페이스 포맷 함수
/* @param {number} paceSec - 페이스 (초 단위)
 * @returns {string} - 포맷된 페이스 문자열 (예: "5'30\"")
 */
export function formatPace(paceSec) {
  if (!paceSec || paceSec === 0) return `0'00"`; // 표시용 기본값

  const minutes = Math.floor(paceSec / 60);
  const seconds = Math.floor(paceSec % 60);

  return `${minutes}'${seconds < 10 ? '0' : ''}${seconds}"`;
}

// 칼로리 계산 함수 (거리: km, 운동 종류: 'walk' 또는 'run')
export function calculateCalories(distanceKm, type) {
  const CALORIES_PER_KM = {
    walk: 50, // 걷기 기준 kcal/km
    run: 70, // 러닝 기준 kcal/km
  };

  const calorieRate = CALORIES_PER_KM[type];
  return Math.round(distanceKm * calorieRate);
}

// 거리 계산 함수 (위도, 경도 단위: 도)
export function haversineDistance(coord1, coord2) {
  const toRad = value => (value * Math.PI) / 180;

  const R = 6371000; // 지구 반지름 (m)
  const dLat = toRad(coord2.latitude - coord1.latitude);
  const dLon = toRad(coord2.longitude - coord1.longitude);

  const lat1 = toRad(coord1.latitude);
  const lat2 = toRad(coord2.latitude);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance;
}

export function calculateElevateGain(coords) {
  if (!coords || coords.length < 2) return 0;

  let totalGain = 0;
  for (let i = 1; i < coords.length; i++) {
    const elevationDiff = coords[i].altitude - coords[i - 1].altitude;
    if (elevationDiff > 0) {
      totalGain += elevationDiff;
    }
  }

  return Math.round(totalGain); // m 단위로 반환
}

/*
  * 시간 포맷 함수 (초 단위 입력)
 @param {number} time - 시간 (초 단위)
 @returns {string} - 포맷된 시간 문자열(분:초) (예: "05:30")
 */
export const formatTime = time => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return `${minutes < 10 ? '0' : ''}${minutes}:${
    seconds < 10 ? '0' : ''
  }${seconds}`;
};
