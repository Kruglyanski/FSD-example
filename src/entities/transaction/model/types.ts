import { ImageSourcePropType } from "react-native";

export type TTransactionCategory = 'Money Transfer' | 'Food' | 'Entertainment' | 'Shopping';

export interface ITransaction {
  id: string;
  title: string;
  category: TTransactionCategory;
  date: string;
  amount: string;
  image?: ImageSourcePropType;
}
