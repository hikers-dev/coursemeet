//before
// [
//   {latitude: 37.6593, longitude: 126.98},
//   {latitude: 37.6593, longitude: 126.98},
//   {latitude: 37.6593, longitude: 126.98},
//   {latitude: 37.6593, longitude: 126.98},
//   {latitude: 37.6592037, longitude: 126.98},
// ];

//after
//  [
//       [126.9784, 37.5665],
//       [126.9785, 37.5666],
//       [126.9786, 37.5667],
//       [126.9787, 37.5668],
//       [126.9788, 37.5669],
//       [126.9789, 37.567],
//     ]

export function toArray(
  coordinates: {latitude: number; longitude: number}[],
): number[][] {
  const arr = coordinates.map(coord => {
    const {latitude, longitude} = coord;
    return [longitude, latitude]; // [경도, 위도] 순서
  });
  return arr;
}
