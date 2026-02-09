import { useMemo } from 'react';
import { useFinance } from './useFinance';
import { PeriodStats, Balance } from '@/types';

export function useStats() {
  const { expenses, categories, balances } = useFinance();

  const getStatsForPeriod = (period: 'daily' | 'weekly' | 'monthly' | 'annual', year?: number): PeriodStats => {
    const now = new Date();
    const selectedYear = year || now.getFullYear();
    
    const filtered = expenses.filter((expense) => {
      const expenseDate = new Date(expense.date);
      const expenseYear = expenseDate.getFullYear();
      
      if (period === 'annual') {
        return expenseYear === selectedYear;
      }
      
      if (expenseYear !== selectedYear) return false;
      
      if (period === 'monthly') {
        return expenseDate.getMonth() === now.getMonth();
      }
      
      if (period === 'weekly') {
        const weekAgo = new Date(now);
        weekAgo.setDate(now.getDate() - 7);
        return expenseDate >= weekAgo;
      }
      
      if (period === 'daily') {
        return expenseDate.toDateString() === now.toDateString();
      }
      
      return false;
    });

    const filteredBalances = balances.filter((balance) => {
      const balanceDate = new Date(balance.date);
      const balanceYear = balanceDate.getFullYear();
      
      if (period === 'annual') {
        return balanceYear === selectedYear;
      }
      
      if (balanceYear !== selectedYear) return false;
      
      if (period === 'monthly') {
        return balanceDate.getMonth() === now.getMonth();
      }
      
      if (period === 'weekly') {
        const weekAgo = new Date(now);
        weekAgo.setDate(now.getDate() - 7);
        return balanceDate >= weekAgo;
      }
      
      if (period === 'daily') {
        return balanceDate.toDateString() === now.toDateString();
      }
      
      return false;
    });

    const total = filtered.reduce((sum, exp) => sum + exp.amount, 0);
    const balance = filteredBalances.reduce((sum, bal) => sum + bal.amount, 0);
    const remaining = balance - total;
    const byCategory: Record<string, number> = {};
    
    filtered.forEach((expense) => {
      const category = categories.find((c) => c.id === expense.categoryId);
      const categoryName = category?.name || 'Desconhecido';
      byCategory[categoryName] = (byCategory[categoryName] || 0) + expense.amount;
    });

    return {
      total,
      byCategory,
      count: filtered.length,
      balance,
      remaining,
    };
  };

  const dailyStats = useMemo(() => getStatsForPeriod('daily'), [expenses]);
  const weeklyStats = useMemo(() => getStatsForPeriod('weekly'), [expenses]);
  const monthlyStats = useMemo(() => getStatsForPeriod('monthly'), [expenses]);
  const annualStats = useMemo(() => getStatsForPeriod('annual'), [expenses]);

  return {
    dailyStats,
    weeklyStats,
    monthlyStats,
    annualStats,
    getStatsForPeriod,
  };
}
