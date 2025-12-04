import React, { FC, memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ITransaction } from '../model/types';
import { colors, radius } from '../../../shared/config/theme';
import { formatDate } from '../../../shared/lib/formatDate';
import { Avatar } from '../../../shared/ui/Avatar';

interface Props {
  item: ITransaction;
  categoryColor?: string;
}

export const TransactionRow: FC<Props> = memo(({ item, categoryColor }) => {
  const dateObj = new Date(item.date);
  const dotColor = categoryColor ?? colors.accent;

  return (
    <View style={styles.row}>
      <Avatar avatar={item.image} name={item.title} />
      <View style={styles.textBlock}>
        <Text style={styles.title}>{item.title}</Text>
        <View style={styles.categoryRow}>
          <View style={[styles.categoryDot, { backgroundColor: dotColor }]} />
          <Text style={styles.category}>{item.category}</Text>
        </View>
      </View>
      <View style={styles.leftText}>
        <Text style={styles.amount}>${item.amount}</Text>
        <Text style={styles.date}>{formatDate(dateObj)}</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: colors.card,
    borderRadius: radius.m,
    marginBottom: 6,
  },
  textBlock: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    marginRight: 6,
  },
  category: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  leftText: {
    flex: 1,
    alignItems: 'flex-end',
  },
  amount: {
    marginBottom: 2,
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: 500,
  },
  date: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
