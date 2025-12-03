import React, { FC, memo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  Image,
  Pressable,
} from 'react-native';
import { ICard } from '../model/types';
import { colors } from '../../../shared/config/theme';
import { CardBackground } from '../../../shared/ui/CardBackground';

interface Props {
  data: ICard;
  style?: ViewStyle;
  onPress?: (id: string) => void;
}

export const Card: FC<Props> = memo(({ data, style, onPress }) => {

  const onPressCard = useCallback(() => {
    onPress?.(data.id);
  }, [onPress, data.id]);

  return (
    <Pressable onPress={onPressCard} disabled={!onPress}>
      <CardBackground variant={data.variant} style={style}>
        <View style={styles.logoWrapper}>
          <Image
            source={require('../../../assets/img/mastercard.png')}
          />
        </View>
        <Text style={styles.balance}>${data.balance}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.type}>{data.type}</Text>
          <Text style={styles.number}>{data.number}</Text>
        </View>
      </CardBackground>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  logoWrapper: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  balance: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  type: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  number: {
    fontSize: 14,
    color: colors.textPrimary,
  },
});
