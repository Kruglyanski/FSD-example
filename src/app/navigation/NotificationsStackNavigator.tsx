import React, { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NotificationsStackParamList } from './types';
import { colors } from '../../shared/config/theme';
import { NotificationsPage } from '../../pages/notifications';
import { NotificationsHeader } from '../../widgets/notifications-header';

const Stack = createNativeStackNavigator<NotificationsStackParamList>();

export const NotificationsStackNavigator: FC = () => {

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Notifications"
        component={NotificationsPage}
        options={{
          header: ({ navigation }) => (
            <NotificationsHeader navigation={navigation} />
          ),
        }}
      />
    </Stack.Navigator>
  );
};
