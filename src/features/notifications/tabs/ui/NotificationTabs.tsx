import React, { FC, memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, radius } from '../../../../shared/config/theme';
import { TTabKey } from '../model/useNotificationTabs';

interface TabItem {
  key: TTabKey;
  label: string;
}

const tabs: TabItem[] = [
  { key: 'all', label: 'All' },
  { key: 'payments', label: 'Payments' },
  { key: 'system', label: 'System' },
  { key: 'delivery', label: 'Delivery' },
  { key: 'travel', label: 'Travel' },
];

interface Props {
  activeTab: TTabKey;
  onTabPress: (key: TTabKey) => void;
}

export const NotificationTabs: FC<Props> = memo(({ activeTab, onTabPress }) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {tabs.map(tab => {
          const isActive = tab.key === activeTab;

          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.button}
              onPress={() => onTabPress(tab.key)}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.label, isActive && styles.labelActive]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
              {isActive && <View style={styles.underline} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: spacing.s,
    paddingTop: spacing.l,
    paddingBottom: spacing.s,
    backgroundColor: colors.background,  
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 2,
    borderBottomColor: colors.textSecondary,
  },
  button: {
    alignItems: 'center',
    paddingHorizontal: spacing.s,
    paddingBottom: spacing.s,
    position: 'relative',
  },
  label: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  labelActive: {
    color: colors.accent,
  },
  underline: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    bottom: -2, 
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
  },
});
