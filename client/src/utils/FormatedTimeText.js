//운동 결과: 운동 완료 시간 포맷 함수(현재시간을 텍스트 형태로 반환)
export const FormatedTimeText = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  let hour = date.getHours();
  let minute = date.getMinutes();
  if (hour < 10) hour = '0' + hour;
  if (minute < 10) minute = '0' + minute;
  const ampm = hour >= 12 ? '오후' : '오전';
  return `${year}년 ${month}월 ${day}일 - ${ampm} ${hour}:${minute}`;
};
