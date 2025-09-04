export const LineStringFormatter = lineString => {
  const coordinates = lineString
    .slice('LINESTRING ('.length, -1)
    .split(', ')
    .map(coord => coord.split(' '))
    .map(coord => [parseFloat(coord[0]), parseFloat(coord[1])]);

  return coordinates;
};

export const BboxFormatter = polygon => {
  const coordinates = polygon
    .slice('POLYGON (('.length, -2)
    .split(', ')
    .map(coord => coord.split(' '))
    .map(coord => [parseFloat(coord[0]), parseFloat(coord[1])]);

  return coordinates;
};
