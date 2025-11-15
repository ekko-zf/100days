import { create } from 'zustand';

interface EditorStore {
  content: string;
  title: string;
  tags: string[];
  category: string;
  isDirty: boolean;
  setContent: (content: string) => void;
  setTitle: (title: string) => void;
  setTags: (tags: string[]) => void;
  setCategory: (category: string) => void;
  reset: () => void;
}

export const useEditorStore = create<EditorStore>((set) => ({
  content: '',
  title: '',
  tags: [],
  category: '编程学习',
  isDirty: false,
  setContent: (content) => set({ content, isDirty: true }),
  setTitle: (title) => set({ title, isDirty: true }),
  setTags: (tags) => set({ tags, isDirty: true }),
  setCategory: (category) => set({ category }),
  reset: () =>
    set({
      content: '',
      title: '',
      tags: [],
      category: '编程学习',
      isDirty: false,
    }),
}));

