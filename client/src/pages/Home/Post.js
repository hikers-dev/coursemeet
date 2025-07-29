import {useRef} from 'react';
import {ScrollView, View} from 'react-native';
import styled from 'styled-components/native';

import {getModeBadge, Title} from '../../components/ReusableComponents';
import {
  Text4Regular,
  Text5Medium,
  Text6SemiBold,
  Text7Bold,
} from '../../components/FontText';
import GlobalColor from '../../GlobalColor';

import PostItem from '../../components/Home/PostItem';

// TODO: ID 받아와서 게시물 정보 가져오기

const SAMPLE_DATA = {
  id: 1,
  nickname: '하이커즈',
  upload_date: '오전 8:20, 2025년 7월 18일',
  title: '안녕하세요! 코스밋 팀입니다 👋',
  content: `코스밋은 이제 막 걸음을 뗀 아가앱이에요.
피드 기능은 아직 개발 초기 단계지만, 앞으로 여러분의 루트와 기록들이 자연스럽게 공유되는 공간이 될 예정입니다.
여기서 곧 여러분 또한 만나길 기대하며, 저희가 직접 다녀온 코스 하나 남기고 가겠습니다!`,
  image: '',
  exercise_type: 'running',
  exercise_date: '오전',
  exercise_distance: '0.0km',
  exercise_speed: '0.0km/h',
  exercise_time: '0h 0m',
  exercise_calories: '0kcal',
  exercise_altitude: '0m',
  greatCount: 2,
  commentCount: 2,
};

const EtoH = exercise_type => {
  switch (exercise_type) {
    case 'running':
      return '러닝';
    case 'walking':
      return '산책';
  }
};

export default function Post({route}) {
  const {postId, titleText} = route.params;
  const commentInputRef = useRef(null);

  const RowItem = ({value, text}) => {
    const ValueInfoText = styled(Text4Regular)`
      color: #767676;
      font-size: 12px;
    `;

    return (
      <View
        style={{
          // flex: 1,
          justifyContent: 'center',
          // gap: 6,
        }}>
        <ValueInfoText>{text}</ValueInfoText>
        <ValueText>{value}</ValueText>
      </View>
    );
  };

  const PostContent = () => {
    return (
      <>
        <Content>{SAMPLE_DATA.content}</Content>

        <ExerciseInfoContent>
          <View>
            <TypeNTime>
              {getModeBadge(SAMPLE_DATA.exercise_type)}
              <ValueText>
                {EtoH(SAMPLE_DATA.exercise_type)}({SAMPLE_DATA.exercise_date})
              </ValueText>
            </TypeNTime>
            <View style={{flex: 1}} />
          </View>

          <View
            style={{
              // flex: 1,
              gap: 12,
            }}>
            <RowContainer>
              <RowItem value={SAMPLE_DATA.exercise_distance} text="거리" />
              <RowItem value={SAMPLE_DATA.exercise_speed} text="속도" />
              <RowItem value={SAMPLE_DATA.exercise_time} text="소요시간" />
            </RowContainer>
            <RowContainer>
              <RowItem value={SAMPLE_DATA.exercise_calories} text="칼로리" />
              <RowItem value={SAMPLE_DATA.exercise_altitude} text="누적고도" />
              {/* <View style={{flex: 1}} /> */}
            </RowContainer>
          </View>
        </ExerciseInfoContent>
      </>
    );
  };

  const Comment = ({nickname, date, comment}) => {
    const Header = styled.View`
      flex-direction: row;
      align-items: center;
      gap: 8px;
    `;
    // NOTE: 임시
    const ProfileImage = styled.View`
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background-color: ${GlobalColor.GrayScale[20]};
    `;
    const Nickname = styled(Text6SemiBold)`
      color: ${GlobalColor.GrayScale[110]};
      font-size: 14px;
    `;
    const Date = styled(Text5Medium)`
      color: #949494;
      font-size: 11px;
    `;
    const Content = styled(Text4Regular)`
      color: ${GlobalColor.GrayScale[110]};
      font-size: 15px;
    `;
    return (
      <View style={{gap: 4}}>
        <Header>
          <ProfileImage />
          <Nickname>{nickname}</Nickname>
          <Date>{date}</Date>
        </Header>
        <Content>{comment}</Content>
      </View>
    );
  };

  return (
    <Container>
      <Title title={titleText} />

      <ScrollView>
        <PostItem
          nickname={SAMPLE_DATA.nickname}
          date={SAMPLE_DATA.upload_date}
          title={SAMPLE_DATA.title}
          contents={<PostContent />}
        />

        <CommentsContainer>
          <Text7Bold style={{color: GlobalColor.GrayScale[130], fontSize: 15}}>
            댓글
          </Text7Bold>
          <Comment
            nickname="에이든"
            date="05/06 12:20"
            comment="초보자라면 절대로 가지말아야 하는 곳"
          />
          <Comment
            nickname="에이든"
            date="05/06 12:20"
            comment="초보자라면 절대로 가지말아야 하는 곳"
          />
        </CommentsContainer>
      </ScrollView>

      <CommentInputContainer onPress={() => commentInputRef.current.focus()}>
        <CommentInput
          ref={commentInputRef}
          style={{paddingVertical: 8, paddingHorizontal: 16}}
        />
      </CommentInputContainer>
    </Container>
  );
}

const Container = styled.KeyboardAvoidingView`
  flex: 1;
  background-color: white;
`;

const Content = styled(Text4Regular)`
  color: ${GlobalColor.GrayScale[110]};
  font-size: 15px;
  margin-bottom: 20px;
`;

const ExerciseInfoContent = styled.View`
  flex-direction: row;
  margin-bottom: 16px;
  justify-content: space-between;
  /* gap: 10px; */
`;
const TypeNTime = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  gap: 6px;
`;
const RowContainer = styled.View`
  flex-direction: row;
  align-items: center;
  /* justify-content: space-evenly; */
  gap: 12px;
`;

const ValueText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[110]};
  font-size: 16px;
`;

const CommentsContainer = styled.View`
  margin: 0 20px;
  padding: 11px 0;
  border-top-width: 1px;
  border-color: ${GlobalColor.GrayScale.border};
  gap: 20px;
`;

const CommentInputContainer = styled.Pressable`
  padding: 16px 24px;
  border-radius: 8px 8px 0 0;
  border-width: 1px;
  border-color: ${GlobalColor.GrayScale.border};
`;

const CommentInput = styled.TextInput.attrs({
  placeholder: '댓글 입력...',
  placeholderTextColor: GlobalColor.GrayScale[70],
})`
  border-radius: 4px;
  background-color: #f6f6f8;
  font-family: 'Pretendard-Regular';
  font-size: 13px;
  font-weight: 400;
  color: ${GlobalColor.GrayScale[125]};
`;
