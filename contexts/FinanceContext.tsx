import React, { createContext, ReactNode, useState, useEffect } from 'react';
import { Category, Expense, Balance } from '@/types';
import { storageService } from '@/services/storageService';

interface FinanceContextType {
  categories: Category[];
  expenses: Expense[];
  balances: Balance[];
  addCategory: (name: string) => Promise<void>;
  updateCategory: (id: string, name: string) => Promise<void>;
  addExpense: (description: string, amount: number, categoryId: string) => Promise<void>;
  addBalance: (description: string, amount: number) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  loading: boolean;
}

export const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const DEFAULT_CATEGORY: Category = {
  id: 'default',
  name: 'A definir',
  isDefault: true,
  createdAt: Date.now(),
};

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([DEFAULT_CATEGORY]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [balances, setBalances] = useState<Balance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [loadedCategories, loadedExpenses, loadedBalances] = await Promise.all([
        storageService.getCategories(),
        storageService.getExpenses(),
        storageService.getBalances(),
      ]);
      
      const allCategories = [DEFAULT_CATEGORY, ...loadedCategories];
      setCategories(allCategories);
      setExpenses(loadedExpenses);
      setBalances(loadedBalances);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const addCategory = async (name: string) => {
    const newCategory: Category = {
      id: Date.now().toString(),
      name,
      createdAt: Date.now(),
    };
    
    const customCategories = categories.filter((c) => !c.isDefault);
    const updatedCustom = [...customCategories, newCategory];
    await storageService.saveCategories(updatedCustom);
    setCategories([DEFAULT_CATEGORY, ...updatedCustom]);
  };

  const updateCategory = async (id: string, name: string) => {
    const customCategories = categories.filter((c) => !c.isDefault).map((c) => 
      c.id === id ? { ...c, name } : c
    );
    await storageService.saveCategories(customCategories);
    setCategories([DEFAULT_CATEGORY, ...customCategories]);
  };

  const addExpense = async (description: string, amount: number, categoryId: string) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      description,
      amount,
      categoryId,
      date: Date.now(),
      createdAt: Date.now(),
    };
    
    const updated = [...expenses, newExpense];
    await storageService.saveExpenses(updated);
    setExpenses(updated);
  };

  const addBalance = async (description: string, amount: number) => {
    const newBalance: Balance = {
      id: Date.now().toString(),
      description,
      amount,
      date: Date.now(),
      createdAt: Date.now(),
    };
    
    const updated = [...balances, newBalance];
    await storageService.saveBalances(updated);
    setBalances(updated);
  };

  const deleteCategory = async (id: string) => {
    const customCategories = categories.filter((c) => !c.isDefault && c.id !== id);
    await storageService.saveCategories(customCategories);
    setCategories([DEFAULT_CATEGORY, ...customCategories]);
  };

  const deleteExpense = async (id: string) => {
    const updated = expenses.filter((e) => e.id !== id);
    await storageService.saveExpenses(updated);
    setExpenses(updated);
  };

  return (
    <FinanceContext.Provider
      value={{
        categories,
        expenses,
        balances,
        addCategory,
        updateCategory,
        addExpense,
        addBalance,
        deleteCategory,
        deleteExpense,
        loading,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}
