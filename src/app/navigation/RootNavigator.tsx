/**
 * Root native-stack navigator that wraps the bottom tab navigator and
 * exposes full-screen routes such as the Profile screen.
 */
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { BottomTabNavigator } from './BottomTabNavigator';
import { ProfileScreen } from '../../features/profile/ui/ProfileScreen';
import { Colors } from '../../core/constants/colors';
import { Strings } from '../../core/constants/strings';

const Stack = createNativeStackNavigator<RootStackParamList>();

/** Root navigator: tabs at the base, full-screen Profile pushed on top. */
export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.BACKGROUND },
        headerTintColor: Colors.TEXT_PRIMARY,
        headerTitleStyle: { color: Colors.TEXT_PRIMARY },
      }}>
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: Strings.PROFILE_TITLE }}
      />
    </Stack.Navigator>
  );
};
