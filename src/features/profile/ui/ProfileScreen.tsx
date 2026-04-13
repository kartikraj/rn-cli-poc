/**
 * ProfileScreen — full-screen native-stack screen showing the greeting
 * passed from MoreScreen plus a FlatList of posts fetched via TanStack Query.
 */
import React from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  ListRenderItemInfo,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../app/navigation/types';
import { useProfileViewModel } from './hooks/useProfileViewModel';
import { PostItem } from './components/PostItem';
import { Post } from '../data/models/Post';
import { Colors } from '../../../core/constants/colors';
import { ApiError } from '../../../core/network/ApiError';
import { styles } from './profileScreen.styles';

type ProfileScreenProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;

/** Full-screen Profile — displays the greeting arg and a list of posts. */
export const ProfileScreen: React.FC<ProfileScreenProps> = ({ route }) => {
  const { greeting } = route.params;
  const { posts, isLoading, error } = useProfileViewModel(greeting);

  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={Colors.PRIMARY} />
      </View>
    );
  }

  if (error !== null) {
    return (
      <View style={styles.loaderContainer}>
        <Text style={styles.errorText}>
          {error instanceof ApiError
            ? `Error ${error.status}: ${error.message}`
            : error.message}
        </Text>
      </View>
    );
  }

  const renderItem = ({ item }: ListRenderItemInfo<Post>) => (
    <PostItem post={item} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>{greeting}</Text>
      <FlatList
        data={posts}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};
