/**
 * Home screen — displays a centred welcome message and a button
 * that invokes the native Toast TurboModule.
 * Contains zero business logic; all text sourced from Strings constants.
 */
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import NativeToast from '../../../core/native/NativeToast';
import { Strings } from '../../../core/constants/strings';
import { styles } from './homeScreen.styles';

/** Placeholder home screen shown on the first bottom tab. */
export const HomeScreen: React.FC = () => {
  const handleShowToast = () => {
    NativeToast.showNativeToast(Strings.HOME_TOAST_MESSAGE);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{Strings.HOME_TITLE}</Text>
      <TouchableOpacity style={styles.button} onPress={handleShowToast}>
        <Text style={styles.buttonText}>{Strings.HOME_SHOW_TOAST_BUTTON}</Text>
      </TouchableOpacity>
    </View>
  );
};
