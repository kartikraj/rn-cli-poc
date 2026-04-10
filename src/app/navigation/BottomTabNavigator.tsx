/**
 * Bottom tab navigator that houses the Home and More tabs.
 */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { BottomTabParamList } from './types';
import { HomeScreen } from '../../features/home/ui/HomeScreen';
import { MoreScreen } from '../../features/more/ui/MoreScreen';
import { Colors } from '../../core/constants/colors';
import { Strings } from '../../core/constants/strings';

const Tab = createBottomTabNavigator<BottomTabParamList>();

/** Renders the bottom tab navigation with Home and More tabs. */
export const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: Colors.TAB_ACTIVE,
        tabBarInactiveTintColor: Colors.TAB_INACTIVE,
        tabBarStyle: { backgroundColor: Colors.BACKGROUND },
        headerShown: false,
      }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: Strings.TAB_HOME,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name="More"
        component={MoreScreen}
        options={{
          tabBarLabel: Strings.TAB_MORE,
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>☰</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
};
