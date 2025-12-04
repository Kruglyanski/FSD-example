import React, { FC } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { RootTabs } from '../../navigation/RootTabs';

export const RouterProvider: FC = () => {
  return (
    <NavigationContainer>
      <RootTabs />
    </NavigationContainer>
  );
};
