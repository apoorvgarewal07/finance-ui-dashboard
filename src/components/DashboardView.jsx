import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Wallet, TrendingUp, TrendingDown, Lightbulb } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function DashboardView() {
  const { transactions } = useFinance();

  // Summary calculations
  const { totalBalance, income, expenses } = useMemo(() => {
    return transactions.reduce((acc, t) => {
      if (t.type === 'income') {
        acc.income += t.amount;
        acc.totalBalance += t.amount;
      } else {
        acc.expenses += t.amount;
        acc.totalBalance -= t.amount;
      }
      return acc;
    }, { totalBalance: 0, income: 0, expenses: 0 });
  }, [transactions]);

  // Chart data calculations
  const monthlyData = useMemo(() => {
    // Basic aggregation by date (for demo, grouping just by day)
    const grouped = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date))
      .reduce((acc, t) => {
        const dateStr = format(parseISO(t.date), 'MMM dd');
        if (!acc[dateStr]) {
          acc[dateStr] = { date: dateStr, balance: 0, income: 0, expense: 0 };
        }
        if (t.type === 'income') acc[dateStr].income += t.amount;
        else acc[dateStr].expense += t.amount;
        return acc;
      }, {});
    
    let runningBalance = 0;
    return Object.values(grouped).map(day => {
      runningBalance += (day.income - day.expense);
      return { ...day, balance: runningBalance };
    });
  }, [transactions]);

  const categoryData = useMemo(() => {
    const expensesOnly = transactions.filter(t => t.type === 'expense');
    const grouped = expensesOnly.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    return Object.keys(grouped).map((key) => ({
      name: key,
      value: grouped[key]
    })).sort((a, b) => b.value - a.value);
  }, [transactions]);

  const topCategory = categoryData.length > 0 ? categoryData[0] : null;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-lg shadow-lg">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{label}</p>
          <p className="font-semibold text-slate-800 dark:text-slate-200">
            ₹{payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Overview</h2>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Balance</p>
              <p className="text-3xl font-bold text-slate-800 dark:text-white">₹{totalBalance.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Income</p>
              <p className="text-3xl font-bold text-slate-800 dark:text-white">₹{income.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 rounded-xl">
              <TrendingDown size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Expenses</p>
              <p className="text-3xl font-bold text-slate-800 dark:text-white">₹{expenses.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Balance Trend Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors min-h-[400px]">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">Balance Trend</h3>
          <div className="h-72 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="balance" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expenses by Category */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors flex flex-col">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">Spending Breakdown</h3>
          <div className="h-64 flex-1 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie
                  data={categoryData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {categoryData.slice(0, 4).map((category, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-xs text-slate-600 dark:text-slate-300 truncate">{category.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-md">
        <div className="flex items-center space-x-3 mb-4">
          <Lightbulb className="text-indigo-200" size={24} />
          <h3 className="text-lg font-semibold">Financial Insights</h3>
        </div>
        <ul className="space-y-2">
          {topCategory && (
            <li className="flex items-start">
              <span className="mr-2 opacity-80">•</span>
              <span>Your highest spending category is <strong>{topCategory.name}</strong> (₹{topCategory.value.toFixed(2)}).</span>
            </li>
          )}
          <li className="flex items-start">
            <span className="mr-2 opacity-80">•</span>
            <span>You have saving rate of <strong>{income > 0 ? ((income - expenses) / income * 100).toFixed(1) : 0}%</strong> based on your documented transactions.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 opacity-80">•</span>
            <span>{income > expenses ? "Great job! You're spending less than you earn." : "Watch out, your expenses are higher than your income."}</span>
          </li>
        </ul>
      </div>

    </div>
  );
}
