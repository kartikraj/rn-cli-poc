/**
 * Raw API call for fetching posts from JSONPlaceholder.
 * Single-responsibility: only handles the endpoint path and response type.
 * Network details (base URL, error handling) are managed by the shared ApiClient.
 * The api client is lazily imported so the module is only resolved on first call.
 */
import { Post } from '../models/Post';

/**
 * Fetches all posts via the shared API client.
 * @returns A promise that resolves to an array of Post objects.
 */
export const fetchPosts = async (): Promise<Post[]> => {
  const { api } = await import('../../../../core/network/apiClient');
  return api.get<Post[]>('/posts');
};
