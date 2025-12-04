import { INotification } from './types';

export const mockNotifications: INotification[] = [
  {
    id: 'n1',
    date: '2025-12-04T17:49:00.000Z',
    title: 'Received from Anna',
    subtitle: '+$110',
    description: 'Debit •• 4385\n$4,098.12',
    category: 'payments',
    unread: true,
    avatar: require('../../../assets/img/avatar2.png'),
  },
  {
    id: 'n2',
    date: '2025-12-02T23:08:00.000Z',
    title: 'See our limited offer!',
    description: 'Would you like to visit new countries?\nMaybe it’s your time!',
    category: 'travel',
  },
  {
    id: 'n3',
    date: '2025-06-16T06:18:00.000Z',
    title: 'Sent to •• 2041',
    subtitle: '-$14.62',
    description: 'Debit •• 4385\n$3,987.5',
    category: 'payments',
  },
  {
    id: 'n4',
    date: '2025-03-24T15:44:00.000Z',
    title: 'New login into account',
    description:
      'You have logged in from a new location:\niOS 26.0.1 · 109.255.84.7 · Spain',
    category: 'system',
  },
];
