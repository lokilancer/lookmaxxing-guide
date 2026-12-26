export function getStreakMessage(checkedDays, habit) {
  if (!habit) return 'Pick a habit to start your week.';
  if (!checkedDays) return 'Fresh week, fresh start. Check in whenever you like.';
  if (checkedDays === 1) return 'One small win. That counts.';
  if (checkedDays < 7) return `${checkedDays} check-ins this week. Keep your own pace.`;
  return 'Seven check-ins. Make room for rest next week, too.';
}
