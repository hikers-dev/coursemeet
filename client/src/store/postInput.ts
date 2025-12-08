import {create} from 'zustand';
import {combine} from 'zustand/middleware';

type postInputState = {
  title: string;
  content: string;
};
type postInputActions = {
  setTitle: (title: string) => void;
  setContent: (content: string) => void;
  resetPost: () => void;
};

const initialPostState: postInputState = {
  title: '',
  content: '',
};

export const usePostInputStore = create(
  combine(
    initialPostState,
    (set): postInputActions => ({
      setTitle: (title: string) => set(() => ({title})),
      setContent: (content: string) => set(() => ({content})),
      resetPost: () => set(() => initialPostState),
    }),
  ),
);
