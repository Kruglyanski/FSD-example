import { getDateKey } from "./getDateKey";

export const formatSectionLabel = (
  d: Date,
  todayKey: string,
  yesterdayKey: string,
) => {
  const key = getDateKey(d);
  if (key === todayKey) return 'Today';
  if (key === yesterdayKey) return 'Yesterday';

  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};