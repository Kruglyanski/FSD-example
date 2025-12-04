import React, { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from './types';
import { HomePage } from '../../pages/home';
import { colors } from '../../shared/config/theme';
import { HomeHeader } from '../../pages/home/ui/HomeHeder';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export const HomeStackNavigator: FC = () => {
  const userName = 'Charlotte';

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomePage}
        options={{
          header: () => (
            <HomeHeader
              userName={userName}
              onPressLeft={() => {}}
              onPressRight={() => {}}
            />
          ),
        }}
      />
    </Stack.Navigator>
  );
};
