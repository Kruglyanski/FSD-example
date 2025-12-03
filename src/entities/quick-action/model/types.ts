import { ImageSourcePropType } from "react-native";

export type TQuickActionKey = 'travel' | 'delivery' | 'bonuses' | 'support';

export interface IQuickAction {
  id: string;
  key: TQuickActionKey;
  label: string;
  imageSrc: ImageSourcePropType;
}
