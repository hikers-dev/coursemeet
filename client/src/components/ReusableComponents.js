import {View, ViewComponent} from 'react-native';

import GlobalColor from '../GlobalColor';
import Icons from '../assets/svg';

/**
 * 코스 타입에 따른 배지 생성
 *
 * @param {'산책' | '런닝' | '등산'} type 코스 타입
 * @returns {ViewComponent} 배지
 */
export const getModeBadge = type => {
  const ICON_SIZE = 13;
  const ICON_COLOR = GlobalColor.white;
  const BADGE_SIZE = 18;
  const badgeColor = {
    산책: '#A9BCD0',
    런닝: '#E07A5F',
    등산: '#6A994E',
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
    case '산책':
      return badgeCreator(
        type,
        <Icons.MapWalkingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case '런닝':
      return badgeCreator(
        type,
        <Icons.MapRunningIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case '등산':
      return badgeCreator(
        type,
        <Icons.MapClimbingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    default:
      return null;
  }
};
