import React, { FC, memo } from 'react';
import { View, Text, StyleSheet, ImageSourcePropType } from 'react-native';
import { INotification } from '../model/types';
import { colors, radius } from '../../../shared/config/theme';
import { Avatar } from '../../../shared/ui/Avatar';
import { capitalizeFirst, formatDateHuman } from '../../../shared';

interface Props {
  item: INotification;
}

const images: Record<string, ImageSourcePropType> = {
  travel: require('../../../assets/img/travel.png'),
  bonuses: require('../../../assets/img/bonuses.png'),
  support: require('../../../assets/img/support.png'),
  delivery: require('../../../assets/img/delivery.png'),
  system: require('../../../assets/img/system.png'),
  payments: require('../../../assets/img/payments.png'),
};

export const NotificationCard: FC<Props> = memo(({ item }) => {
  return (
    <View style={styles.card}>
      <View style={styles.avatarWrapper}>
        <Avatar
          avatar={item.avatar ?? images[item.category]}
          name={item.title}
          size={item.avatar ? 42 : 20}
          useRadius={!!item.avatar}
        />
      </View>
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.flex}>
            <Text style={styles.title}>{item.title}</Text>
            {item.subtitle && (
              <Text
                style={[
                  styles.money,
                  item.subtitle!.startsWith('-') && styles.moneyNegative,
                ]}
              >
                {item.subtitle}
              </Text>
            )}
          </View>
          {item.unread && <View style={styles.unreadDot} />}
        </View>

        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.time}>
          {formatDateHuman(item.date)} · {capitalizeFirst(item.category)}
        </Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  card: {
    flexDirection: 'row',
    paddingRight: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
    borderRadius: 18,
  },
  content: {
    flex: 1,
  },
  avatarWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.m,
    width: 42,
    height: 42,
    marginRight: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 2,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  money: {
    color: colors.accent,
    fontSize: 21,
    fontWeight: '600',
  },
  moneyNegative: {
    color: colors.danger,
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    marginTop: 4,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    marginVertical: 4,
  },
  time: {
    color: colors.textSoft,
    fontSize: 11,
  },
});
