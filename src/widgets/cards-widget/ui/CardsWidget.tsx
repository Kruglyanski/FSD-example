import React, {
  FC,
  useMemo,
  useRef,
  useState,
  useEffect,
  memo,
  useCallback,
} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  useWindowDimensions,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { mockCards, Card, ICard } from '../../../entities/card';
import { spacing, colors } from '../../../shared/config/theme';

import { Icomoon } from '../../../shared/ui/AppIcon';

const RATIO = 98 / 142; // высота / ширина как в макете
const ADD_WIDTH = 40;
const ADD_BORDER_RADIUS = 16;

const keyExtractor = (item: ICard) => item.id;

export const CardsWidget: FC = memo(() => {
  const { width } = useWindowDimensions();
  const [isScrolling, setIsScrolling] = useState(false);
  const plusOpacity = useRef(new Animated.Value(1)).current;
  const flatlistRef = useRef<FlatList<ICard> | null>(null);

  const cardsPerScreen = useMemo(() => {
    if (width < 500) return 2;
    if (width < 900) return 4;
    return 6;
  }, [width]);

  const gap = spacing.s;
  const pagePadding = spacing.m;
  const availableWidth = width - pagePadding * 2;
  const cardWidth =
    (availableWidth - ADD_WIDTH - gap * cardsPerScreen) / cardsPerScreen;
  const cardHeight = cardWidth * RATIO;

  useEffect(() => {
    Animated.timing(plusOpacity, {
      toValue: isScrolling ? 0 : 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  }, [isScrolling, plusOpacity]);

  useEffect(() => {
  const timeout = setTimeout(() => {
    flatlistRef.current?.scrollToOffset({
      offset: 50,
      animated: true,
    });

    setTimeout(() => {
      flatlistRef.current?.scrollToOffset({
        offset: 0,
        animated: true,
      });
    }, 300);
  }, 300);

  return () => clearTimeout(timeout);
}, []);

  const handleScrollStart = useCallback(() => {
    setIsScrolling(true);
  }, []);

  const handleScrollStop = useCallback(() => {
    setIsScrolling(false);
  }, []);

  const handleAddCard = useCallback(() => {
    //no-op
  }, []);

  const contentStyle = useMemo(
    () => ({
      paddingRight: gap + ADD_WIDTH,
      gap,
    }),
    [gap],
  );

  const cardStyle = useMemo(
    () => ({ width: cardWidth, height: cardHeight }),
    [cardWidth, cardHeight],
  );

  const renderItem = useCallback(
    ({ item }: { item: ICard }) => <Card data={item} style={cardStyle} />,
    [cardStyle],
  );

  return (
    <View style={styles.root}>
      <FlatList
      ref={flatlistRef}
        data={mockCards}
        keyExtractor={keyExtractor}
        horizontal
        bounces={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={contentStyle}
        renderItem={renderItem}
        onScrollBeginDrag={handleScrollStart}
        onMomentumScrollBegin={handleScrollStart}
        onMomentumScrollEnd={handleScrollStop}
        onScrollEndDrag={handleScrollStop}
      />

      <Animated.View
        style={[
          styles.addCard,
          {
            width: ADD_WIDTH,
            height: cardHeight,
            opacity: plusOpacity,
          },
        ]}
      >
        <TouchableOpacity
          onPress={handleAddCard}
          style={[
            styles.addCardInner,
            {
              width: ADD_WIDTH,
              height: cardHeight,
            },
          ]}
        >
          <Icomoon name="plus" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    marginBottom: spacing.s,
    position: 'relative',
  },
  addCard: {
    position: 'absolute',
    top: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: ADD_BORDER_RADIUS,
    borderBottomLeftRadius: ADD_BORDER_RADIUS,
    backgroundColor: colors.background,
  },

  addCardInner: {
    flex: 1,
    borderRadius: ADD_BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  addPlus: {
    fontSize: 28,
    color: colors.textPrimary,
    fontWeight: '500',
    marginTop: -4,
  },
});
