export function ToGeoJSON(coords) {
  if (!Array.isArray(coords) || coords.length < 2) {
    return {
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: [],
      },
      properties: {},
    };
  }

  return {
    type: 'Feature',
    geometry: {
      type: 'LineString',
      coordinates: coords.map(p => [p.longitude, p.latitude]),
    },
    properties: {},
  };
}
