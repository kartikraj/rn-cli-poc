/**
 * Post domain model — mirrors the shape returned by the JSONPlaceholder API.
 */

/** Represents a single post from https://jsonplaceholder.typicode.com/posts. */
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
