<<<<<<< HEAD
import {useMapContext} from '../../contexts/MapContext';
import {getCourses} from '../../api/DatabaseApiController';
import {ModeSelectModal} from '../ReusableComponents';

export default function MapModeSelectModal() {
  const {modeIdx, setModeIdx, modeSelectRef, setCourses} = useMapContext();

  return (
    <ModeSelectModal
      ref={modeSelectRef}
      title="운동 종류 선택"
      containAll={true}
      onSelected={idx => {
        if (idx !== modeIdx) {
          // NOTE: hiking은 현재 지원하지 않음
          getCourses(['walking', 'running', undefined][idx])
            .then(res => setCourses(res.data))
            .catch(err => console.log(`[ModSelectModal] ${err}`));
          setModeIdx(idx);
        }
      }}
    />
  );
}
=======
import {useMapContext} from '../../contexts/MapContext';
import {getCourses} from '../../api/DatabaseApiController';
import {ModeSelectModal} from '../ReusableComponents';

export default function MapModeSelectModal() {
  const {modeIdx, setModeIdx, modeSelectRef, setCourses} = useMapContext();

  return (
    <ModeSelectModal
      ref={modeSelectRef}
      title="운동 종류 선택"
      containAll={true}
      onSelected={idx => {
        if (idx !== modeIdx) {
          // NOTE: hiking은 현재 지원하지 않음
          getCourses(['walking', 'running', undefined][idx])
            .then(res => setCourses(res.data))
            .catch(err => console.log(`[ModSelectModal] ${err}`));
          setModeIdx(idx);
        }
      }}
    />
  );
}
>>>>>>> 07b0382 (feat: 서버개발)
