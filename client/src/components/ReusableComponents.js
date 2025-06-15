import {View, ViewComponent} from 'react-native';

import GlobalColor from '../GlobalColor';
import Icons from '../assets/svg';

/**
 * 코스 타입에 따른 배지 생성
 *
 * @param {'walking' | 'running' | 'hiking'} type 코스 타입
 * @returns {ViewComponent} 배지
 */
export const getModeBadge = type => {
  const ICON_SIZE = 13;
  const ICON_COLOR = GlobalColor.white;
  const BADGE_SIZE = 18;
  const badgeColor = {
    walking: '#A9BCD0',
    running: '#E07A5F',
    hiking: '#6A994E',
  };

  const badgeCreator = (type, icon) => {
    return (
      <View
        style={{
          backgroundColor: badgeColor[type],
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
    case 'walking':
      return badgeCreator(
        type,
        <Icons.MapWalkingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case 'running':
      return badgeCreator(
        type,
        <Icons.MapRunningIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case 'hiking':
      return badgeCreator(
        type,
        <Icons.MapClimbingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    default:
      return null;
  }
};
