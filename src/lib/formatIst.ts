/** Formats current local time in Asia/Kolkata (IST) as `HH:MM IST`. */
export function formatISTTime(): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    return `${formatted} IST`;
  } catch {
    return 'IST';
  }
}
