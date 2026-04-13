/**
 * useProfileViewModel — ViewModel hook for ProfileScreen.
 * Orchestrates data fetching via TanStack Query and exposes derived state.
 */
import { useQuery } from '@tanstack/react-query';
import { Post } from '../../data/models/Post';
import { getPostsUseCase } from '../usecases/GetPostsUseCase';
import { ApiError } from '../../../../core/network/ApiError';

interface ProfileViewModel {
  greeting: string;
  posts: Post[];
  isLoading: boolean;
  error: ApiError | Error | null;
}

/**
 * Provides ProfileScreen with greeting text, posts list, loading, and error state.
 * @param greeting - Navigation parameter passed from the More screen.
 */
export const useProfileViewModel = (greeting: string): ProfileViewModel => {
  const { data, isLoading, error } = useQuery<Post[], ApiError>({
    queryKey: ['posts'],
    queryFn: getPostsUseCase,
  });

  return {
    greeting,
    posts: data ?? [],
    isLoading,
    error: error ?? null,
  };
};
