import {createContext, useContext, useRef} from 'react';

const MapContext = createContext();

export function MapProvider({children}) {
  const modeSelectRef = useRef(null);
  const cameraRef = useRef(null);
  const carouselRef = useRef(null);

  return (
    <MapContext.Provider
      value={{
        modeSelectRef,
        cameraRef,
        carouselRef,
      }}>
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  return useContext(MapContext);
}
