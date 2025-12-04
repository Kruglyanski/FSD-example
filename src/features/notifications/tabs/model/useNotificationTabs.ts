import { useState } from 'react';
import { TNotificationCategory } from '../../../../entities/notification';

export type TTabKey = 'all' | TNotificationCategory;

export const useNotificationTabs = () => {
  const [activeTab, setActiveTab] = useState<TTabKey>('all');

  const onTabPress = (key: TTabKey) => setActiveTab(key);

  return { activeTab, onTabPress };
};
