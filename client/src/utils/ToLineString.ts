export function ToLineString(
  coordinates: {latitude: number; longitude: number}[],
): string {
  const line = coordinates
    .map(coord => {
      const {latitude, longitude} = coord;
      return `${longitude} ${latitude}`; // WKT는 "경도 위도" 순서
    })
    .join(', ');

  return `LINESTRING(${line})`;
}

// [
//   {latitude: 37.6593, longitude: 126.98},
//   {latitude: 37.6593, longitude: 126.98},
//   {latitude: 37.6593, longitude: 126.98},
//   {latitude: 37.6593, longitude: 126.98},
//   {latitude: 37.6592037, longitude: 126.98},
// ];
