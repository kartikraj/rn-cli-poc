/**
 * GetPostsUseCase — orchestrates fetching posts from the repository.
 * Acts as the single entry point for the UI layer to request post data.
 */
import { Post } from '../../data/models/Post';
import { getPosts } from '../../data/repository/PostRepository';

/**
 * Fetches the list of posts via the repository.
 * @returns A promise resolving to an array of Post domain objects.
 */
export const getPostsUseCase = async (): Promise<Post[]> => {
  return getPosts();
};
