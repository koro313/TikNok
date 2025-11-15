
import type { Transaction } from '@/lib/types';

const getPastDate = (daysAgo: number, hoursAgo: number = 0, minutesAgo: number = 0): string => {
  const date = new Date('2025-07-15T12:00:00.000Z'); // Use a fixed, static date to prevent hydration errors
  date.setDate(date.getDate() - daysAgo);
  date.setHours(date.getHours() - hoursAgo);
  date.setMinutes(date.getMinutes() - minutesAgo);
  return date.toISOString();
};

export const mockTransactions: Transaction[] = [
  {
    id: 'txn1',
    date: getPastDate(0, 1, 30), // 1 hour 30 minutes ago
    description: 'Purchase of H Koin (10 USD package)',
    amountAppCurrency: 1250, // 1000 base + 250 bonus
    amountUSD: -10, // USD spent by user
    status: 'successful',
    type: 'purchase',
  },
  {
    id: 'txn3',
    date: getPastDate(2, 0, 15), // 2 days 15 minutes ago
    description: 'Failed H Koin Purchase (Insufficient Funds)',
    amountAppCurrency: null,
    amountUSD: -50, // Attempted USD spend
    status: 'failed',
    type: 'purchase',
  },
  {
    id: 'txn4',
    date: getPastDate(3, 8, 0), // 3 days 8 hours ago
    description: 'Gift sent to @UserX',
    amountAppCurrency: -500,
    amountUSD: null,
    status: 'successful',
    type: 'gift_sent',
  },
  {
    id: 'txn5',
    date: getPastDate(4, 2, 0), // 4 days 2 hours ago
    description: 'Gift received from @UserY',
    amountAppCurrency: 1000,
    amountUSD: null, // Gifts are in app currency
    status: 'successful',
    type: 'gift_received',
  },
  {
    id: 'txn7',
    date: getPastDate(0, 0, 5), // 5 minutes ago
    description: 'Purchase request for H Koin (30 USD)', 
    amountAppCurrency: 3000,
    amountUSD: -30, 
    status: 'pending',
    type: 'purchase',
  },
  {
    id: 'txn8',
    date: getPastDate(0, 2, 0), // 2 hours ago
    description: 'Daily Login Bonus',
    amountAppCurrency: 50,
    amountUSD: null,
    status: 'successful',
    type: 'bonus',
  },
  {
    id: 'txn9',
    date: getPastDate(0, 10, 0), // 10 hours ago
    description: 'Purchase of H Koin (50 USD package)',
    amountAppCurrency: 6250, // 5000 base + 1250 bonus
    amountUSD: -50, // USD spent by user
    status: 'successful',
    type: 'purchase',
  },
];
