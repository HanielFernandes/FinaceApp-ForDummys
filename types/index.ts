export interface Category {
  id: string;
  name: string;
  isDefault?: boolean;
  createdAt: number;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  categoryId: string;
  date: number;
  createdAt: number;
}

export interface Balance {
  id: string;
  description: string;
  amount: number;
  date: number;
  createdAt: number;
}

export interface PeriodStats {
  total: number;
  byCategory: Record<string, number>;
  count: number;
  balance?: number;
  remaining?: number;
}
