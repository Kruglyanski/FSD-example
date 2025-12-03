import { IQuickAction } from './types';

export const QUICK_ACTIONS: IQuickAction[] = [
  {
    id: 'qa-travel',
    key: 'travel',
    label: 'Travel',
    imageSrc: require('../../../assets/img/travel.png'),
  },
  {
    id: 'qa-delivery',
    key: 'delivery',
    label: 'Delivery',
    imageSrc: require('../../../assets/img/delivery.png'),
  },
  {
    id: 'qa-bonuses',
    key: 'bonuses',
    label: 'Bonuses',
    imageSrc: require('../../../assets/img/bonuses.png'),
  },
  {
    id: 'qa-support',
    key: 'support',
    label: 'Support',
    imageSrc: require('../../../assets/img/support.png'),
  },
] as const;
