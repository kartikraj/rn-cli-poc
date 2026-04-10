/**
 * PostItem — renders a single post with a bold title and regular body text.
 */
import React from 'react';
import { View, Text } from 'react-native';
import { Post } from '../../data/models/Post';
import { styles } from './postItem.styles';

interface PostItemProps {
  post: Post;
}

/** Displays the title (bold) and body (regular) of a single post. */
export const PostItem: React.FC<PostItemProps> = ({ post }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </View>
  );
};
