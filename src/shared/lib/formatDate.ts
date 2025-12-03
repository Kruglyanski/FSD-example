export const formatDate = (dateObj: Date) => `${dateObj.toLocaleString('en-US', {
  month: 'short'
})} ${dateObj.getDate()}, ${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}`;