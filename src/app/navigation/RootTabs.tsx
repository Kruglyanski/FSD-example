import React, { FC } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RootTabParamList } from './types';
import { HomeStackNavigator } from './HomeStackNavigator';
import { colors } from '../../shared/config/theme';
import { View, Text } from 'react-native';
import { Icomoon } from '../../shared/ui/AppIcon';
import { NotificationsStackNavigator } from './NotificationsStackNavigator';

const Tab = createBottomTabNavigator<RootTabParamList>();

const MockScreen: FC<{ label: string }> = ({ label }) => (
  <View
    style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background,
    }}
  >
    <Text style={{ color: colors.textPrimary, fontSize: 18 }}>{label}</Text>
  </View>
);

export const RootTabs: FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textPrimary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStackNavigator}
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Icomoon name="home-1" color={color} size={20} />
          ),
        }}
      />

      <Tab.Screen
        name="Payments"
        component={() => <MockScreen label="Payments" />}
        options={{
          title: 'Payments',
          tabBarIcon: ({ color }) => (
            <Icomoon name="invest" color={color} size={20} />
          ),
        }}
      />

      <Tab.Screen
        name="History"
        component={() => <MockScreen label="History" />}
        options={{
          title: 'History',
          tabBarIcon: ({ color }) => (
            <Icomoon name="clock" color={color} size={20} />
          ),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={() => <MockScreen label="Analytics" />}
        options={{
          title: 'Analytics',
          tabBarIcon: ({ color }) => (
            <Icomoon name="pie" color={color} size={20} />
          ),
        }}
      />
      <Tab.Screen
        name="Notifications"
        component={NotificationsStackNavigator}
        options={{
          title: 'Notifications',
          tabBarIcon: ({ color }) => (
            <Icomoon name="chat" color={color} size={20} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
