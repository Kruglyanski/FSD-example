import React, { FC, memo, ReactNode } from 'react';
import { ImageBackground, StyleSheet, ViewStyle } from 'react-native';
import { radius } from '../config/theme';

interface Props {
  variant: 'orange' | 'gray';
  style?: ViewStyle;
  children: ReactNode;
}

const images = {
  orange: require('../../assets/img/card-orange.jpg'),
  gray: require('../../assets/img/card-gray.jpg'),
};

export const CardBackground: FC<Props> = memo(({ variant, style, children }) => {
  return (
    <ImageBackground
      source={images[variant]}
      style={[styles.wrapper, style]}
      imageStyle={styles.image}
    >
      {children}
    </ImageBackground>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    padding: 12,
    justifyContent: 'space-between',
    borderRadius: radius.m,
    overflow: 'hidden',
  },
  image: {
    width: 300,
    height: 260,
    borderRadius: radius.m,
    resizeMode: 'cover',
  },
});
