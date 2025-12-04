export const formatSectionTitle = (date: Date, todayKey: string, yesterdayKey: string) => {
  const dateKey = date.toDateString();

  const day = date.getDate();
  const monthName = date.toLocaleString('en-US', { month: 'long' });

  if (dateKey === todayKey) {
    // Today, 17 June
    return `Today, ${day} ${monthName}`;
  }

  if (dateKey === yesterdayKey) {
    // Yesterday, 16 June
    return `Yesterday, ${day} ${monthName}`;
  }

  // 24 March, 2025
  return `${day} ${monthName}, ${date.getFullYear()}`;
};
