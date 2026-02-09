import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category, Expense, Balance } from '@/types';

const CATEGORIES_KEY = '@finance_categories';
const EXPENSES_KEY = '@finance_expenses';
const BALANCES_KEY = '@finance_balances';

export const storageService = {
  async getCategories(): Promise<Category[]> {
    try {
      const data = await AsyncStorage.getItem(CATEGORIES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading categories:', error);
      return [];
    }
  },

  async saveCategories(categories: Category[]): Promise<void> {
    try {
      await AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    } catch (error) {
      console.error('Error saving categories:', error);
      throw error;
    }
  },

  async getExpenses(): Promise<Expense[]> {
    try {
      const data = await AsyncStorage.getItem(EXPENSES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading expenses:', error);
      return [];
    }
  },

  async saveExpenses(expenses: Expense[]): Promise<void> {
    try {
      await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving expenses:', error);
      throw error;
    }
  },

  async getBalances(): Promise<Balance[]> {
    try {
      const data = await AsyncStorage.getItem(BALANCES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading balances:', error);
      return [];
    }
  },

  async saveBalances(balances: Balance[]): Promise<void> {
    try {
      await AsyncStorage.setItem(BALANCES_KEY, JSON.stringify(balances));
    } catch (error) {
      console.error('Error saving balances:', error);
      throw error;
    }
  },
};
