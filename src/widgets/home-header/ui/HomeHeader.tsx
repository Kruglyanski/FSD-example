import React, { FC } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../../../shared/config/theme';
import { Icomoon } from '../../../shared/ui/AppIcon';

interface Props {
  userName: string;
  onPressLeft: () => void;
  onPressRight?: () => void;
}

export const HomeHeader: FC<Props> = ({
  userName,
  onPressLeft,
  onPressRight,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.root,
        { paddingTop: insets.top + 6 },
      ]}
    >
      <View style={styles.row}>
        <TouchableOpacity
          onPress={onPressLeft}
          style={styles.left}
          activeOpacity={0.7}
        >
          <View style={styles.avatar}>
          <Icomoon name="user-1" size={18} color={colors.textPrimary} />
          </View>
          <Text style={styles.userName}>{userName}</Text>
          <Icomoon name="chevron-right" size={16} color={colors.textPrimary} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onPressRight}
          style={styles.right}
          activeOpacity={0.7}
        >
          <Icomoon name="qr" size={18} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.m,
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.card,
  },
  userName: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 8,
  },
  right: {
  },
});
