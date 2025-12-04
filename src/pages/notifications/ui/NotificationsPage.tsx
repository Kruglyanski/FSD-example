import React, { FC } from 'react';
import { NotificationsList } from '../../../widgets/notifications-list';
import {
  NotificationTabs,
  useNotificationTabs,
} from '../../../features/notifications/tabs';

export const NotificationsPage: FC = () => {
  const { activeTab, onTabPress } = useNotificationTabs();
  return (
    <>
      <NotificationTabs activeTab={activeTab} onTabPress={onTabPress} />
      <NotificationsList activeTab={activeTab} />
    </>
  );
};
