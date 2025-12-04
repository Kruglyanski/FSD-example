import { ImageSourcePropType } from "react-native";

export type TNotificationCategory = 'payments' | 'system' | 'delivery' | 'travel';

export interface INotification {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  date: string;
  category: TNotificationCategory;
  unread?: boolean;
  avatar?: ImageSourcePropType;
}
