import React, { FC, memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { spacing } from '../../../shared/config/theme';
import {
  QuickActionItem,
  QUICK_ACTIONS,
  IQuickAction,
} from '../../../entities/quick-action';

interface Props {
  onActionPress?: (key: IQuickAction['key']) => void;
}

export const HomeQuickActions: FC<Props> = memo(({ onActionPress }) => {
  return (
    <View style={styles.container}>
      {QUICK_ACTIONS.map((qa) => (
        <QuickActionItem
          key={qa.id}
          data={qa}
          onPress={onActionPress}
        />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.s,
    paddingTop: spacing.s,
    paddingBottom: spacing.s,
  },
});
