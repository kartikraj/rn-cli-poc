/**
 * More screen — shows a title and a button that navigates to the Profile screen
 * passing a greeting string as a navigation parameter.
 */
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../app/navigation/types';
import { Strings } from '../../../core/constants/strings';
import { styles } from './moreScreen.styles';

type MoreScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

/** More tab screen — entry point to navigate to the full-screen Profile. */
export const MoreScreen: React.FC = () => {
  const navigation = useNavigation<MoreScreenNavigationProp>();

  const handleGoToProfile = () => {
    navigation.navigate('Profile', { greeting: Strings.MORE_GREETING });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{Strings.MORE_TITLE}</Text>
      <TouchableOpacity style={styles.button} onPress={handleGoToProfile}>
        <Text style={styles.buttonText}>{Strings.MORE_GO_TO_PROFILE}</Text>
      </TouchableOpacity>
    </View>
  );
};
