import { useState } from 'react';

export type Page = 'home' | 'explore' | 'trending' | 'post' | 'author';

export type NavigationState = {
  page: Page;
  postId?: string;
  authorId?: string;
};

export const useNavigation = () => {
  const [state, setState] = useState<NavigationState>({ page: 'home' });

  const navigate = (newState: NavigationState) => {
    setState(newState);
  };

  return { state, navigate };
};
