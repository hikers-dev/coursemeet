import {View} from 'react-native';

import GlobalColor from '@src/GlobalColor';
import Icons from '@assets/svg';
import {ExerciseMode, ExerciseType} from '@src/constants/Constants';

/**
 * 코스 타입에 따른 배지 생성
 */
export default function ModeBadge({
  type,
  ICON_SIZE = 13,
  BADGE_SIZE = 18,
}: {
  type: Exclude<ExerciseType, 'all'>;
  ICON_SIZE?: number;
  BADGE_SIZE?: number;
}) {
  const ICON_COLOR = GlobalColor.white;
  const badgeColor = {
    walking: '#A9BCD0',
    running: '#E07A5F',
    hiking: '#6A994E',
  };

  const badgeCreator = (badgeColor: string, icon: JSX.Element) => {
    return (
      <View
        style={{
          backgroundColor: badgeColor,
          alignItems: 'center',
          justifyContent: 'center',
          width: BADGE_SIZE,
          height: BADGE_SIZE,
          borderRadius: 5,
        }}>
        {icon}
      </View>
    );
  };

  switch (type) {
    case ExerciseMode.WALKING:
      return badgeCreator(
        badgeColor.walking,
        <Icons.MapWalkingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case ExerciseMode.RUNNING:
      return badgeCreator(
        badgeColor.running,
        <Icons.MapRunningIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case ExerciseMode.HIKING:
      return badgeCreator(
        badgeColor.hiking,
        <Icons.MapClimbingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    default:
      throw new Error(`[ModeBadge] doesn\'t support this type: ${type}`);
  }
}
