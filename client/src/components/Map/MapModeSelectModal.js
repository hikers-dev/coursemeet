import {useMapStateStore} from '@src/store/useMapStateStore';
import {getCourses} from '../../api/DatabaseApiController';
import {useMapContext} from '../../contexts/MapContext';
import {ModeSelectModal} from '../GlobalComponents';

export default function MapModeSelectModal() {
  const {modeSelectRef} = useMapContext();
  const currentMode = useMapStateStore(state => state.currentMode);
  const setCurrentMode = useMapStateStore(state => state.setCurrentMode);
  const setCourses = useMapStateStore(state => state.setCourses);

  return (
    <ModeSelectModal
      ref={modeSelectRef}
      title="운동 종류 선택"
      containAll={true}
      onSelected={async type => {
        if (type !== currentMode) {
          // NOTE: hiking은 현재 지원하지 않음
          const response = await getCourses(type);
          if (response.status === 200) {
            setCourses(response.data.data);
            setCurrentMode(type);
          }
        }
      }}
    />
  );
}
