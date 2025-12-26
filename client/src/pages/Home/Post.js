import {useEffect, useRef, useState} from 'react';
import {ScrollView, View} from 'react-native';
import styled from 'styled-components/native';

import GlobalColor from '../../constants/globalColor';
import {
  ModeBadge,
  Text4Regular,
  Text5Medium,
  Text6SemiBold,
  Text7Bold,
  Title,
} from '@src/components/GlobalComponents';
import {getPostByPostId} from '@src/api/databaseApiController';
import {getTime} from '@src/utils/getTime';

import PostItem from '../../components/Home/PostItem';

const formatAmPm = isoString => {
  if (!isoString) return '';

  const cleaned = isoString.replace(/(\.\d{0,3})\d+$/, '$1');
  const date = new Date(cleaned);

  if (isNaN(date.getTime())) return '';

  const kstHour = date.getUTCHours() + 9; // KST 보정
  const hour = (kstHour + 24) % 24; // 음수 보정

  return hour < 12 ? '오전' : '오후';
};

const EtoH = exercise_type => {
  switch (exercise_type) {
    case 'RUNNING':
      return '러닝';
    case 'WALKING':
      return '산책';
  }
};

export default function Post({route}) {
  const {postId} = route.params;
  const commentInputRef = useRef(null);
  const [postData, setPostData] = useState(null);
  useEffect(() => {
    const fetchPostData = async () => {
      try {
        const response = await getPostByPostId(postId);
        const raw = response.data.data;

        const formatted = {
          ...raw,
          exerciseDateFormatted: formatAmPm(raw.exerciseDate),
        };

        setPostData(formatted);
      } catch (error) {
        console.error('Error fetching post data:', error.message);
      }
    };

    fetchPostData();
  }, [postId]);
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
        <Content>{postData.content}</Content>

        <ExerciseInfoContent>
          <View>
            <TypeNTime>
              <ModeBadge type={postData.exerciseType.toLowerCase()} />
              <ValueText>
                {EtoH(postData.exerciseType)}({postData.exerciseDateFormatted})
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
              <RowItem value={postData.exerciseDistance + 'km'} text="거리" />
              <RowItem value={postData.exerciseSpeed + 'km/h'} text="속도" />
              <RowItem
                value={getTime(postData.exerciseDuration)}
                text="소요시간"
              />
            </RowContainer>
            <RowContainer>
              <RowItem
                value={postData.exerciseCalories + 'kcal'}
                text="칼로리"
              />
              <RowItem
                value={postData.exerciseAltitude + 'm'}
                text="누적고도"
              />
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
      background-color: ${GlobalColor.GRAY[20]};
    `;
    const Nickname = styled(Text6SemiBold)`
      color: ${GlobalColor.GRAY[110]};
      font-size: 14px;
    `;
    const Date = styled(Text5Medium)`
      color: #949494;
      font-size: 11px;
    `;
    const Content = styled(Text4Regular)`
      color: ${GlobalColor.GRAY[110]};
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
    <>
      {postData ? (
        <Container>
          <Title title={'게시물 피드'} />

          <ScrollView>
            <PostItem
              title={postData.title}
              nickname={postData.nickname}
              createdAt={postData.createAt}
              contents={<PostContent />}
              route={postData.route}
            />

            <CommentsContainer>
              <Text7Bold style={{color: GlobalColor.GRAY[130], fontSize: 15}}>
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

          <CommentInputContainer
            onPress={() => commentInputRef.current.focus()}>
            <CommentInput
              ref={commentInputRef}
              style={{paddingVertical: 8, paddingHorizontal: 16}}
            />
          </CommentInputContainer>
        </Container>
      ) : null}
    </>
  );
}

const Container = styled.KeyboardAvoidingView`
  flex: 1;
  background-color: white;
`;

const Content = styled(Text4Regular)`
  color: ${GlobalColor.GRAY[110]};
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
  color: ${GlobalColor.GRAY[110]};
  font-size: 16px;
`;

const CommentsContainer = styled.View`
  margin: 0 20px;
  padding: 11px 0;
  border-top-width: 1px;
  border-color: ${GlobalColor.GRAY.BORDER};
  gap: 20px;
`;

const CommentInputContainer = styled.Pressable`
  padding: 16px 24px;
  border-radius: 8px 8px 0 0;
  border-width: 1px;
  border-color: ${GlobalColor.GRAY.BORDER};
`;

const CommentInput = styled.TextInput.attrs({
  placeholder: '댓글 입력...',
  placeholderTextColor: GlobalColor.GRAY[70],
})`
  border-radius: 4px;
  background-color: #f6f6f8;
  font-family: 'Pretendard-Regular';
  font-size: 13px;
  font-weight: 400;
  color: ${GlobalColor.GRAY[125]};
`;
