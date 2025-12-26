export const formatDate = isoString => {
  if (!isoString) return '';

  const cleaned = isoString.replace(/(\.\d{0,3})\d+$/, '$1');
  const date = new Date(cleaned);

  if (isNaN(date.getTime())) return '';

  // Force KST (UTC+9)
  const kst = new Date(date.getTime() + 9 * 60 * 60 * 1000);

  return kst.toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};
