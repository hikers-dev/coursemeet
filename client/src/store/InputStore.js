import {create} from 'zustand';

export const useTitleStore = create(set => ({
  title: '',
  setTitle: input => set({title: input}),
  resetTitle: () => set({title: ''}),
}));
export const useContentStore = create(set => ({
  content: '',
  setContent: input => set({content: input}),
  resetContent: () => set({content: ''}),
}));
