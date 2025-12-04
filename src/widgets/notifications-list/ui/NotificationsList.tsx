import React, { FC, useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  SectionListData,
} from 'react-native';
import { colors, spacing } from '../../../shared/config/theme';
import {
  mockNotifications,
  INotification,
  NotificationCard,
} from '../../../entities/notification';
import { TTabKey } from '../../../features/notifications/tabs';
import {
  buildNotificationSections,
  INotificationSection,
} from '../lib/buildNotificationSections';

interface Props {
  activeTab: TTabKey;
}

const keyExtractor = (item: INotification) => item.id;

export const NotificationsList: FC<Props> = ({ activeTab }) => {
  const [items] = useState<INotification[]>(mockNotifications);

  const sections = useMemo(
    () => buildNotificationSections(items, activeTab),
    [activeTab, items],
  );

  const renderSectionHeader = useCallback(
    ({
      section,
    }: {
      section: SectionListData<INotification, INotificationSection>;
    }) => (
      <Text style={styles.sectionLabel}>{section.title.toUpperCase()}</Text>
    ),
    [],
  );

  const renderItem = useCallback(
    ({ item }: { item: INotification }) => <NotificationCard item={item} />,
    [],
  );
  const separator = useCallback(
    () => <View style={styles.sectionSeparator} />,
    [],
  );

  const ListEmptyComponent = useMemo(
    () => (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No notifications here</Text>
        <Text style={styles.emptyText}>
          You don’t have any {activeTab} notifications yet.
        </Text>
      </View>
    ),
    [activeTab],
  );

  return (
    <View style={styles.root}>
      <SectionList
        sections={sections}
        keyExtractor={keyExtractor}
        renderSectionHeader={renderSectionHeader}
        renderItem={renderItem}
        ListEmptyComponent={ListEmptyComponent}
        renderSectionFooter={separator}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.m,
    paddingBottom: spacing.xl,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: spacing.sm,
    marginTop: spacing.m,
  },
  empty: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: 'center',
  },
  sectionSeparator: {
    height: 0.5,
    backgroundColor: colors.textMuted,
    marginVertical: 8,
    marginHorizontal: -spacing.m,
  },
});
