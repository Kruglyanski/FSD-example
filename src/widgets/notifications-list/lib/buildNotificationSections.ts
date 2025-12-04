import { INotification } from '../../../entities/notification';
import { TTabKey } from '../../../features/notifications/tabs';
import { formatSectionTitle } from './formatSectionTitle';
import { getDateKey } from './getDataKey';

export interface INotificationSection {
  title: string;
  date: Date;
  data: INotification[];
}

export const buildNotificationSections = (
  items: INotification[],
  activeTab: TTabKey,
  now: Date = new Date(),
): INotificationSection[] => {
  const source =
    activeTab === 'all' ? items : items.filter(n => n.category === activeTab);

  const todayKey = now.toDateString();
  const yesterdayDate = new Date(now);
  yesterdayDate.setDate(now.getDate() - 1);
  const yesterdayKey = yesterdayDate.toDateString();

  const map: Record<string, INotificationSection> = {};

  source.forEach(n => {
    const dateObj = new Date(n.date);
    const groupKey = getDateKey(dateObj);

    if (!map[groupKey]) {
      map[groupKey] = {
        title: formatSectionTitle(dateObj, todayKey, yesterdayKey),
        date: dateObj,
        data: [],
      };
    }

    map[groupKey].data.push(n);
  });

  const res = Object.values(map).sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  );

  res.forEach(section => {
    section.data.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
  });

  return res;
};
