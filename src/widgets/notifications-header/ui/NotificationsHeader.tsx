import React, { FC, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../../../shared/config/theme';
import { Icomoon } from '../../../shared/ui/AppIcon';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

interface Props {
  navigation: NativeStackHeaderProps['navigation'];
}

export const NotificationsHeader: FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const onPressRight = useCallback(() => {}, []);

  return (
    <View style={[styles.root, { paddingTop: insets.top + 6 }]}>
      <View style={styles.row}>
        <TouchableOpacity
          onPress={navigation.goBack}
          style={styles.left}
          activeOpacity={0.7}
        >
          <Icomoon name="chevron-left" size={18} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <TouchableOpacity
          onPress={onPressRight}
          style={styles.right}
          activeOpacity={0.7}
        >
          <Icomoon name="message" size={18} color={colors.textPrimary} />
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
  left: {},

  title: {
    color: colors.textPrimary,
    fontSize: 21,
    fontWeight: '500',
    marginLeft: 8,
  },
  right: {},
});
