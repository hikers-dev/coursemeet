import styled from 'styled-components/native';
import {useRef} from 'react';

import GlobalColor from '../../constants/globalColor';
import Icons from '@assets/svg';

import {postPostComment} from '@src/api/databaseApiController';
import {usePostCommentInputStore} from '@src/store/usePostCommentInputStore';

export default function CommentInputContainer({postId, onComment}) {
  const commentInput = usePostCommentInputStore(state => state.commentInput);
  const setCommentInput = usePostCommentInputStore(
    state => state.setCommentInput,
  );
  const resetCommentInput = usePostCommentInputStore(
    state => state.resetCommentInput,
  );

  const commentInputRef = useRef(null);
  const handleSubmitComment = async () => {
    try {
      await postPostComment(postId, commentInput);
      resetCommentInput();
      commentInputRef.current.blur();
      onComment();
    } catch (error) {
      console.error('Error submitting comment:', error.message);
    }
  };

  return (
    <Container onPress={() => commentInputRef.current.focus()}>
      <CommentInput
        ref={commentInputRef}
        style={{paddingVertical: 8, paddingHorizontal: 16}}
        value={commentInput}
        onChangeText={text => setCommentInput(text)}
      />
      <SendButton
        onPress={() => {
          handleSubmitComment();
        }}
        disabled={!commentInput}>
        <Icons.SendIcon
          color={commentInput ? GlobalColor.ORANGE[1] : GlobalColor.GRAY[45]}
        />
      </SendButton>
    </Container>
  );
}

const Container = styled.Pressable`
  padding: 16px 24px;
  border-radius: 8px 8px 0 0;
  border-width: 1px;
  border-color: ${GlobalColor.GRAY.BORDER};
  flex-direction: row;
  justify-content: space-between;
  justify-items: stretch;
`;

const CommentInput = styled.TextInput.attrs({
  placeholder: '댓글 입력...',
  placeholderTextColor: GlobalColor.GRAY[70],
  multiline: true,
})`
  border-radius: 4px;
  background-color: #f6f6f8;
  font-family: 'Pretendard-Regular';
  font-size: 13px;
  font-weight: 400;
  color: ${GlobalColor.GRAY[125]};
  flex: 1;
`;
SendButton = styled.Pressable`
  justify-content: center;
  align-items: center;
  margin-left: 12px;
`;
