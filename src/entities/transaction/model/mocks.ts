import { ITransaction } from './types';

export const mockTransactions: ITransaction[] = [
  {
    id: 't1',
    title: 'Matthew Billson',
    category: 'Money Transfer',
    date: '2025-12-01T12:08:00Z',
    amount: '56.19',
    image: require('../../../assets/img/avatar1.png'),
  },
  {
    id: 't2',
    title: 'Starbucks',
    category: 'Food',
    date: '2025-12-03T12:21:00Z',
    amount: '122.47',
    image: require('../../../assets/img/starbucks.png'),
  },
  {
    id: 't3',
    title: 'Netflix',
    category: 'Entertainment',
    date: '2025-12-03T08:53:00Z',
    amount: '13.17',
    image: require('../../../assets/img/netflix.png'),
  },
  {
    id: 't4',
    title: 'AudioFx',
    category: 'Entertainment',
    date: '2025-12-02T09:53:00Z',
    amount: '13.17',
  },
  {
    id: 't5',
    title: 'CityMall',
    category: 'Shopping',
    date: '2025-12-02T08:53:00Z',
    amount: '13.17',
  },
];
