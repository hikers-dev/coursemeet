import Icons from '@assets/svg';
import {Text6SemiBold} from '@src/components/GlobalComponents';
import {EXERCISE_MODE, ExerciseType} from '@src/constants/constants';
import GlobalColor from '@src/constants/globalColor';

/**
 * type에 따른 object(모드) 반환
 *
 * 산책 | 런닝 | 전체
 *
 * @param {ExerciseType} type 인덱스
 * @param {boolean} isColored 활성화 여부
 */
export const getMode = (
  type: Exclude<ExerciseType, 'hiking'>,
  isColored: boolean,
) => {
  switch (type) {
    case EXERCISE_MODE.ALL:
      return {
        name: '전체',
        icon: (
          <Text6SemiBold
            style={{
              fontSize: 18,
              color: isColored ? GlobalColor.ORANGE[3] : GlobalColor.WHITE,
            }}>
            ALL
          </Text6SemiBold>
        ),
      };
    case EXERCISE_MODE.WALKING:
      return {
        name: '산책',
        icon: (
          <Icons.MapWalkingIcon
            size={30}
            color={isColored ? GlobalColor.ORANGE[3] : GlobalColor.WHITE}
          />
        ),
      };
    case EXERCISE_MODE.RUNNING:
      return {
        name: '런닝',
        icon: (
          <Icons.MapRunningIcon
            size={30}
            color={isColored ? GlobalColor.ORANGE[3] : GlobalColor.WHITE}
          />
        ),
      };
    // case ExerciseMode.HIKING:
    //   console.log('[GetMode] hiking mode is not supported');
    //   return null;
    default:
      throw new Error(`[GetMode] doesn\'t support this type: ${type}`);
  }
};
