<<<<<<< HEAD
import styled from 'styled-components/native';
import {useNavigation} from '@react-navigation/native';

import {Text6SemiBold, Text4Regular} from '../FontText';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';
import {MapScreen} from '../../constants/ScreenNames';
import MapImage from '../MapImage';

import {getModeBadge} from '../ReusableComponents';
import {useEffect} from 'react';

// TODO: 각 코스의 이미지, 정보 추가 (API 연동)
// TODO: 코스 상세보기로 이동기능 추가
function parseWKTLineString(wkt) {
  if (typeof wkt !== 'string') return null;

  const matches = wkt.match(/^LINESTRING\s*\((.*)\)$/);
  if (!matches) return null;

  const coords = matches[1]
    .split(',')
    .map(pair => pair.trim().split(' ').map(Number));

  return {
    type: 'LineString',
    coordinates: coords,
  };
}
export default function CourseCard({item}) {
  const navigation = useNavigation();
  const navigationToCourseDetail = () => {
    navigation.navigate(MapScreen.COURSE_DETAIL, {courseId: item.id});
  };
  const geoJsonRoute = parseWKTLineString(item?.route);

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
          {getModeBadge(item.type)}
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
  border-color: ${GlobalColor.GrayScale[20]};
  background-color: ${GlobalColor.white};

  /* android only box shadow */
  elevation: 2;
`;

// 임시
const ImgContainer = styled.View`
  width: 100px;
  height: 100px;
  background-color: ${GlobalColor.GrayScale[10]};
`;

const InfoContainer = styled.View`
  flex: 1;
  padding: 16px;
  gap: 8px;
`;

const TitleText = styled(Text6SemiBold)`
  font-size: 16px;
  color: ${GlobalColor.GrayScale[130]};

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
  color: ${GlobalColor.GrayScale[90]};
`;
=======
import styled from 'styled-components/native';
import {useNavigation} from '@react-navigation/native';

import {Text6SemiBold, Text4Regular} from '../FontText';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';
import {MapScreen} from '../../constants/ScreenNames';

import {getModeBadge} from '../ReusableComponents';

// TODO: 각 코스의 이미지, 정보 추가 (API 연동)
// TODO: 코스 상세보기로 이동기능 추가

export default function CourseCard({item}) {
  const navigation = useNavigation();
  const navigationToCourseDetail = () => {
    navigation.navigate(MapScreen.COURSE_DETAIL, {courseId: item.id});
  };
  return (
    // 카드 선택시 상세페이지로 해당 정보 전달(id 전달)
    <ItemContainer
      onPress={() => {
        navigationToCourseDetail();
        console.log('CourseCard pressed', item.id);
      }}>
      <ImgContainer />

      <InfoContainer>
        <TitleText numberOfLines={1}>{item.name}</TitleText>

        <InnerContainer style={{gap: 8}}>
          {getModeBadge(item.type)}
          <InfoText>
            {item.distance}km ∙ {item.altitude}m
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
  border-color: ${GlobalColor.GrayScale[20]};
  background-color: ${GlobalColor.white};

  /* android only box shadow */
  elevation: 2;
`;

// 임시
const ImgContainer = styled.View`
  width: 100px;
  height: 100%;
  background-color: ${GlobalColor.GrayScale[10]};
`;

const InfoContainer = styled.View`
  flex: 1;
  padding: 16px;
  gap: 8px;
`;

const TitleText = styled(Text6SemiBold)`
  font-size: 16px;
  color: ${GlobalColor.GrayScale[130]};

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
  color: ${GlobalColor.GrayScale[90]};
`;
>>>>>>> 07b0382 (feat: 서버개발)
