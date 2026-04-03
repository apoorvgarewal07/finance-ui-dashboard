import { v4 as uuidv4 } from 'uuid';
import { subDays } from 'date-fns';

const today = new Date();

export const initialTransactions = [
  { id: uuidv4(), date: subDays(today, 1).toISOString(), amount: 3200, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: uuidv4(), date: subDays(today, 2).toISOString(), amount: 45, category: 'Food', type: 'expense', description: 'Groceries' },
  { id: uuidv4(), date: subDays(today, 3).toISOString(), amount: 120, category: 'Transport', type: 'expense', description: 'Gas' },
  { id: uuidv4(), date: subDays(today, 4).toISOString(), amount: 80, category: 'Entertainment', type: 'expense', description: 'Movie Tickets' },
  { id: uuidv4(), date: subDays(today, 5).toISOString(), amount: 1500, category: 'Housing', type: 'expense', description: 'Rent' },
  { id: uuidv4(), date: subDays(today, 6).toISOString(), amount: 200, category: 'Utilities', type: 'expense', description: 'Electric Bill' },
  { id: uuidv4(), date: subDays(today, 7).toISOString(), amount: 300, category: 'Freelance', type: 'income', description: 'Web Design Project' },
  { id: uuidv4(), date: subDays(today, 8).toISOString(), amount: 60, category: 'Food', type: 'expense', description: 'Dinner out' },
  { id: uuidv4(), date: subDays(today, 10).toISOString(), amount: 900, category: 'Housing', type: 'expense', description: 'Repairs' },
  { id: uuidv4(), date: subDays(today, 12).toISOString(), amount: 50, category: 'Entertainment', type: 'expense', description: 'Streaming Service' },
  { id: uuidv4(), date: subDays(today, 15).toISOString(), amount: 200, category: 'Food', type: 'expense', description: 'Groceries' },
  { id: uuidv4(), date: subDays(today, 20).toISOString(), amount: 150, category: 'Transport', type: 'expense', description: 'Train Pass' },
];
