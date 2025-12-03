export const getMonthLabel = (monthNumber: number) => new Date(2025, monthNumber).toLocaleString('en-US', {
  month: 'long',
});