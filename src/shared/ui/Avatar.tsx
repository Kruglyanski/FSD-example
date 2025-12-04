import { FC, memo } from 'react';
import {
  ImageSourcePropType,
  View,
  Image,
  Text,
  StyleSheet,
} from 'react-native';
import { colors, radius } from '../config/theme';

interface IAvatarProps {
  name: string;
  avatar?: ImageSourcePropType;
  size?: number;
  useRadius?: boolean;
}
export const Avatar: FC<IAvatarProps> = memo(({ avatar, name, size = 36, useRadius = true }) => {
  return (
    <View style={[styles.avatar, { width: size, height: size }, useRadius && styles.avatarRadius]}>
      {avatar ? (
        <Image source={avatar} style={styles.avatarImg} />
      ) : (
        <Text style={styles.avatarText}>{name[0]}</Text>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarRadius: {
    borderRadius: radius.s,
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 14,
  },
});
