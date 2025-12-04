import React, { FC, memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../../../shared/config/theme';
import { CATEGORY_COLORS } from '../model/constants';
import { ISegment } from '../lib/buildHomeTransactionsData';
import { getMonthLabel } from '../../../shared/lib/getMonthLabel';

interface Props {
  monthNumber: number;
  segments: ISegment[];
  totalAmount: string;
  changeMonth: () => void;
}
export const HomeTransactionsHeader: FC<Props> = memo(
  ({ changeMonth, monthNumber, totalAmount, segments }) => {
    return (
      <View style={styles.content}>
        <View style={styles.expensesHeader}>
          <Text style={styles.expensesTitle}>
            Expenses in{' '}
            <Text onPress={changeMonth} style={styles.expensesMonth}>
              {getMonthLabel(monthNumber)}
            </Text>
          </Text>
          <Text style={styles.expensesAmount}>${totalAmount}</Text>
        </View>
        <View style={styles.expensesBar}>
          {segments.map(seg => (
            <View
              key={seg.key}
              style={{
                flex: seg.amount,
                backgroundColor: CATEGORY_COLORS[seg.key],
                borderRadius: radius.s,
              }}
            />
          ))}
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.m,
    paddingTop: spacing.l,
  },
  expensesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  expensesTitle: {
    fontSize: 21,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  expensesMonth: {
    fontSize: 21,
    fontWeight: '500',
    color: colors.accent,
  },
  expensesAmount: {
    fontSize: 21,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  expensesBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: radius.pill,
    overflow: 'hidden',
    marginBottom: spacing.xl,
    gap: 1,
  },
});
