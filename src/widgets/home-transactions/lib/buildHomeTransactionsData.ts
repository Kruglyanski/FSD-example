import { ITransaction } from '../../../entities/transaction';
import { CATEGORY_COLORS } from '../model/constants';
import { formatSectionLabel } from './formatSectionLabel';
import { getDateKey } from './getDateKey';

export interface ISection {
  key: string;
  label: string;
  date: Date;
  data: ITransaction[];
}

export interface ISegment {
  key: string;
  amount: number;
}

export const buildHomeTransactionsData = (
  transactions: ITransaction[],
  monthNumber: number,
) => {
  const now = new Date();
  const todayKey = getDateKey(now);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const yesterdayKey = getDateKey(yesterday);

  const sectionsMap: Record<string, ISection> = {};
  const categoryTotals: Record<string, number> = {};
  let totalAmount = 0;

  transactions.forEach(tx => {
    const dateObj = new Date(tx.date);

    if (dateObj.getMonth() !== monthNumber) return;

    const dateKey = getDateKey(dateObj);
    const label = formatSectionLabel(dateObj, todayKey, yesterdayKey);

    if (!sectionsMap[dateKey]) {
      sectionsMap[dateKey] = {
        key: dateKey,
        label,
        date: dateObj,
        data: [],
      };
    }

    sectionsMap[dateKey].data.push(tx); // ✅ пушим в data

    const amount = Number(tx.amount.replace(/[^0-9.-]/g, '')) || 0;
    totalAmount += amount;

    categoryTotals[tx.category] = (categoryTotals[tx.category] ?? 0) + amount;
  });

  const sections: ISection[] = Object.values(sectionsMap).sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  );

  const segments = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .map(([key, amount]) => ({
      key,
      amount,
      color: CATEGORY_COLORS[key],
    }));

  const totalAmountFormatted = totalAmount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return {
    sections,
    segments,
    totalAmountFormatted,
  };
};
