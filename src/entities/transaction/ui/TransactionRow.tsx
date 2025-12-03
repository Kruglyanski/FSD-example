import React, { FC, memo } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { ITransaction } from '../model/types';
import { colors, radius } from '../../../shared/config/theme';
import { formatDate } from '../../../shared/lib/formatDate';

interface Props {
  item: ITransaction;
  categoryColor?: string;
}

export const TransactionRow: FC<Props> = memo(({ item, categoryColor }) => {
  const dateObj = new Date(item.date);
  const dotColor = categoryColor ?? colors.accent;

  return (
    <View style={styles.row}>
      <View style={styles.avatar}>
        {item.image ? (
          <Image source={item.image} style={styles.avatarImg} />
        ) : (
          <Text style={styles.avatarText}>{item.title.charAt(0)}</Text>
        )}
      </View>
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
  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.s,
    backgroundColor: colors.chipBg,
    marginRight: 14,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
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
  textBlock: {
    flex: 1,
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
