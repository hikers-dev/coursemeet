// 정규식으로 변환 ( matches: [lineString, matchedArr] )

/**
 * LineString 형식의 WKT 문자열을 GeoJSON 좌표 배열로 변환
 *
 * LINESTRING (x1 y1, x2 y2, ...) → [[x1, y1], [x2, y2], ...]
 */
export const lineStringFormatter = (lineString: string) => {
  if (typeof lineString !== 'string')
    throw new Error(
      `[lineStringFormatter] ${lineString} is not typeof 'string'`,
    );

  const matches = lineString.match(/^LINESTRING\s*\((.*)\)$/);
  if (!matches)
    throw new Error(`[lineStringFormatter] Invalid WKT format ${lineString}`);

  const coordinates = matches[1]
    .split(', ')
    .map(coord => coord.split(' '))
    .map(coord => [parseFloat(coord[0]), parseFloat(coord[1])]);

  return coordinates;
};

/**
 * Bbox 형식의 WKT 문자열을 GeoJSON 좌표 배열로 변환
 *
 * POLYGON ((x1 y1, x2 y2, ...)) → [[x1, y1], [x2, y2], ...]
 */
export const bboxFormatter = (polygon: string) => {
  if (typeof polygon !== 'string')
    throw new Error(`[bboxFormatter] ${polygon} is not typeof 'string'`);

  const matches = polygon.match(/^POLYGON\s*\(\((.*)\)\)$/);
  if (!matches)
    throw new Error(`[bboxFormatter] Invalid WKT format ${polygon}`);

  const coordinates = matches[1]
    .split(', ')
    .map(coord => coord.split(' '))
    .map(coord => [parseFloat(coord[0]), parseFloat(coord[1])]);

  return coordinates;
};
