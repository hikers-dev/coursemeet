import styled from 'styled-components/native';
import {useNavigation} from '@react-navigation/native';

import {lineStringFormatter} from '@src/utils/courseTextFomatter';
import {GLOBAL_COLOR, mapScreen} from '@constants';
import Icons from '../../../assets/svg';
import {
  MapImage,
  ModeBadge,
  Text4Regular,
  Text6SemiBold,
} from '../GlobalComponents';

export default function CourseCard({item}) {
  const navigation = useNavigation();
  const navigationToCourseDetail = () => {
    navigation.navigate(mapScreen.COURSE_DETAIL, {courseId: item.id});
  };
  const geoJsonRoute = {
    type: 'LineString',
    coordinates: lineStringFormatter(item?.route),
  };

  return (
    // 카드 선택시 상세페이지로 해당 정보 전달(id 전달)
    <ItemContainer
      onPress={() => {
        navigationToCourseDetail();
        console.log('courseCard :', item.route);
      }}>
      <ImgContainer>
        {item && item.route ? (
          <MapImage
            geometry={geoJsonRoute}
            scrollEnabled={false}
            showEndpoints={false}
          />
        ) : (
          <PlaceholderText>Loading map...</PlaceholderText>
        )}
      </ImgContainer>

      <InfoContainer>
        <TitleText numberOfLines={1}>{item.name}</TitleText>

        <InnerContainer style={{gap: 8}}>
          <ModeBadge type={item.type} />
          <InfoText>
            {item.distance / 1000}km ∙ {item.altitude}m
          </InfoText>
        </InnerContainer>

        <InnerContainer>
          <Icons.PlaceIcon />
          <InfoText>{item.location}</InfoText>
        </InnerContainer>
      </InfoContainer>
    </ItemContainer>
  );
}

const ItemContainer = styled.Pressable`
  flex-direction: row;
  align-items: center;
  overflow: hidden;

  border-radius: 12px;
  border-width: 1px;
  border-color: ${GLOBAL_COLOR.GRAY[20]};
  background-color: ${GLOBAL_COLOR.WHITE};

  /* android only box shadow */
  elevation: 2;
`;

// 임시
const ImgContainer = styled.View`
  width: 100px;
  height: 100px;
  background-color: ${GLOBAL_COLOR.GRAY[10]};
`;

const InfoContainer = styled.View`
  flex: 1;
  padding: 16px;
  gap: 8px;
`;

const TitleText = styled(Text6SemiBold)`
  font-size: 16px;
  color: ${GLOBAL_COLOR.GRAY[130]};

  /* overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap; */
`;

const InnerContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

const InfoText = styled(Text4Regular)`
  font-size: 12px;
  color: ${GLOBAL_COLOR.GRAY[90]};
`;
