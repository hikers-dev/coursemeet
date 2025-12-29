import {RefreshControl, ScrollView, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import styled from 'styled-components/native';

import {getPostByPostId, getPostComments} from '@src/api/databaseApiController';
import GlobalColor from '../../constants/globalColor';
import {getTime} from '@src/utils/getTime';
import {
  ModeBadge,
  Text4Regular,
  Text6SemiBold,
  Text7Bold,
  Title,
} from '@src/components/GlobalComponents';

import CommentInputContainer from '@components/Home/CommentInput';
import {PostBottomModal} from '@components/Home/PostBottomModal';
import PostItem from '../../components/Home/PostItem';
import {Comment} from '../../components/Home/Comment';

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
  const {postId, userId} = route.params;
  const [postData, setPostData] = useState(null);
  const [comments, setComments] = useState([]);
  const postBottomModalRef = useRef(null);
  const [selectedPostProps, setSelectedPostProps] = useState({});
  const [isDataLoading, setIsDataLoading] = useState(false);

  const fetchComments = async () => {
    setIsDataLoading(true);
    try {
      const response = await getPostComments(postId);
      const rawComments = response.data.data;
      setComments(rawComments);
      setIsDataLoading(false);
    } catch (error) {
      console.error('Error fetching comments:', error.message);
      setIsDataLoading(false);
    }
  };

  const fetchPosts = async () => {
    try {
      const response = await getPostByPostId(postId);
      const rawPosts = response.data.data;
      const formatted = {
        ...rawPosts,
        exerciseDateFormatted: formatAmPm(rawPosts.exerciseDate),
      };
      setPostData(formatted);
    } catch (error) {
      console.error('Error fetching post data:', error.message);
    }
  };

  const handlePostOptionPress = async ({option, id, userId}) => {
    setSelectedPostProps({option, id, userId});
    postBottomModalRef.current?.present();
  };

  const handleCommentOptionPress = async ({option, id, userId}) => {
    setSelectedPostProps({
      option,
      id,
      userId,
      commentdelcallback: fetchComments,
    });
    postBottomModalRef.current?.present();
  };

  useEffect(() => {
    fetchPosts();
    fetchComments();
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
                value={
                  postData.exerciseCalories
                    ? postData.exerciseCalories + 'kcal'
                    : '0kcal'
                }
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

  return (
    <>
      {postData ? (
        <>
          <Container>
            <Title title={'게시물 피드'} />
            <ScrollView
              refreshControl={
                <RefreshControl
                  refreshing={isDataLoading}
                  onRefresh={fetchComments}
                />
              }>
              <PostItem
                postId={postData.postId}
                title={postData.title}
                nickname={postData.nickname}
                userId={userId}
                createdAt={postData.createAt}
                route={postData.route}
                commentCount={comments.length}
                contents={<PostContent />}
                onOptionPress={handlePostOptionPress}
              />
              <CommentsContainer>
                <Text7Bold style={{color: GlobalColor.GRAY[130], fontSize: 15}}>
                  댓글
                </Text7Bold>
                {comments.map(comment => (
                  <Comment
                    userId={comment.userId}
                    key={comment.commentId}
                    commentId={comment.commentId}
                    nickname={comment.authorName}
                    date={comment.createAt}
                    comment={comment.content}
                    onOptionPress={handleCommentOptionPress}
                  />
                ))}
              </CommentsContainer>
            </ScrollView>

            <CommentInputContainer postId={postId} onComment={fetchComments} />
          </Container>
          <PostBottomModal ref={postBottomModalRef} props={selectedPostProps} />
        </>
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
