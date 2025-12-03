import React, { memo, useCallback, useMemo } from 'react';
import { SectionList, StyleSheet, Text } from 'react-native';
import { HomeQuickActions } from '../../../widgets/home-quick-actions';
import { HomeTransactionsHeader } from '../../../widgets/home-transactions';
import {
  ITransaction,
  mockTransactions,
  TransactionRow,
} from '../../../entities/transaction';
import {
  buildHomeTransactionsData,
  ISection,
} from '../../../widgets/home-transactions/lib/buildHomeTransactionsData';
import { colors, spacing } from '../../../shared/config/theme';
import { CardsWidget } from '../../../widgets/cards-widget';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CATEGORY_COLORS } from '../../../widgets/home-transactions/model/constants';

const keyExtractor = (item: ITransaction) => item.id;
export const HomePage = memo(() => {
  //mocks:
  const transactions = mockTransactions;
  const monthNumber = 11;

  const { sections, segments, totalAmountFormatted } = useMemo(
    () => buildHomeTransactionsData(transactions, monthNumber),
    [transactions, monthNumber],
  );

  const changeMonth = useCallback(() => {
    //no-op
  }, []);

  const renderSectionHeader = useCallback(
    ({ section }: { section: ISection }) => (
      <Text style={styles.sectionTitle}>{section.label}</Text>
    ),
    [],
  );

  const renderItem = useCallback(
    ({ item }: { item: ITransaction }) => (
      <TransactionRow
        item={item}
        categoryColor={CATEGORY_COLORS[item.category]}
      />
    ),
    [],
  );

  const ListHeader = useMemo(
    () => (
      <>
        <HomeQuickActions />
        <CardsWidget />
        <HomeTransactionsHeader
          monthNumber={monthNumber}
          segments={segments}
          changeMonth={changeMonth}
          totalAmount={totalAmountFormatted}
        />
      </>
    ),
    [monthNumber, segments, totalAmountFormatted, changeMonth],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <SectionList
        sections={sections}
        keyExtractor={keyExtractor}
        renderSectionHeader={renderSectionHeader}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.contentStyle}
        stickySectionHeadersEnabled={false}
      />
    </SafeAreaView>
  );
});

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    marginLeft: spacing.m,
    marginBottom: 8,
    marginTop: 12,
  },
  contentStyle: {
    paddingBottom: 100,
    backgroundColor: colors.background,
  },
});
