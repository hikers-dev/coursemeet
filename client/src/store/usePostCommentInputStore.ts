import {create} from 'zustand';
import {combine} from 'zustand/middleware';

type PostCommentInputState = {
  commentInput: string;
};
type PostCommentInputActions = {
  setCommentInput: (input: string) => void;
  resetCommentInput: () => void;
};

const initialPostCommentInputState: PostCommentInputState = {
  commentInput: '',
};
export const usePostCommentInputStore = create(
  combine(
    initialPostCommentInputState,
    (set): PostCommentInputActions => ({
      setCommentInput: (input: string) => set({commentInput: input}),
      resetCommentInput: () => set({commentInput: ''}),
    }),
  ),
);
