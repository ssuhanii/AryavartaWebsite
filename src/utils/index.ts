export const normalizeKey = (name: string): string => {
  return name.replace(/\s+/g, '');
};

export const formatPeriodName = (period: string): string => {
  switch (period) {
    case 'EarlyModern':
      return 'Early Modern';
    case 'LateModern':
      return 'Late Modern';
    default:
      return period;
  }
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const getRandomColor = (): string => {
  const colors = [
    'from-purple-600 to-blue-600',
    'from-green-600 to-blue-600', 
    'from-yellow-600 to-red-600',
    'from-pink-600 to-purple-600',
    'from-indigo-600 to-purple-600',
    'from-red-600 to-yellow-600'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};
