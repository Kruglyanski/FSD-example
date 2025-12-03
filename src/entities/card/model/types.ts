export interface ICard {
  id: string;
  type: 'Debit' | 'Virtual';
  number: string;
  balance: string;
  variant: 'orange' | 'gray';
}
