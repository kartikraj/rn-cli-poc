/**
 * useProfileViewModel — ViewModel hook for ProfileScreen.
 * Orchestrates data fetching via TanStack Query and exposes derived state.
 */
import { useQuery } from '@tanstack/react-query';
import { Post } from '../../data/models/Post';
import { getPostsUseCase } from '../usecases/GetPostsUseCase';

interface ProfileViewModel {
  greeting: string;
  posts: Post[];
  isLoading: boolean;
}

/**
 * Provides ProfileScreen with greeting text, posts list, and loading state.
 * @param greeting - Navigation parameter passed from the More screen.
 */
export const useProfileViewModel = (greeting: string): ProfileViewModel => {
  const { data, isLoading } = useQuery<Post[]>({
    queryKey: ['posts'],
    queryFn: getPostsUseCase,
  });

  return {
    greeting,
    posts: data ?? [],
    isLoading,
  };
};
