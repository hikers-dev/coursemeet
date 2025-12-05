import {create} from 'zustand';

interface State {
  title: string;
  content: string;
}
interface Actions {
  setTitle: (title: string) => void;
  setContent: (content: string) => void;
  resetPost: () => void;
}

const initialPostState = {
  title: '',
  content: '',
};
export const usePostInputStore = create<State & Actions>(set => ({
  ...initialPostState,
  setTitle: (title: string) => set({title}),
  setContent: (content: string) => set({content}),
  resetPost: () => set({...initialPostState}),
}));
