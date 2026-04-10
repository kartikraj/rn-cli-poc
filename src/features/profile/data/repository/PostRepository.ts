/**
 * PostRepository — bridges the raw API layer and the use-case layer.
 * Calls the API function and can optionally map DTOs to domain models.
 */
import { Post } from '../models/Post';
import { fetchPosts } from '../api/postApi';

/** Retrieves all posts, delegating the network call to postApi. */
export const getPosts = async (): Promise<Post[]> => {
  return fetchPosts();
};
