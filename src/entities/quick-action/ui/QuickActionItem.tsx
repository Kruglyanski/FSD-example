import React, { FC, memo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  Image,
} from 'react-native';
import { IQuickAction } from '../model/types';
import { colors } from '../../../shared/config/theme';

interface Props {
  data: IQuickAction;
  style?: ViewStyle;
  onPress?: (key: IQuickAction['key']) => void;
}

export const QuickActionItem: FC<Props> = memo(
  ({
    data,

    style,
    onPress,
  }) => {
    const onPressItem = useCallback(() => {
      onPress?.(data.key);
    }, [onPress, data.key]);

    return (
      <TouchableOpacity
        style={[styles.wrapper, style]}
        activeOpacity={0.8}
        onPress={onPressItem}
      >
        <View style={styles.imageCircle}>
          <Image source={data.imageSrc} style={styles.image} />
        </View>
        <Text style={styles.label} numberOfLines={1}>
          {data.label}
        </Text>
      </TouchableOpacity>
    );
  },
);

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  imageCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  label: {
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '500',
  },
});
