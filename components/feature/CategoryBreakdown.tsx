import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

interface CategoryBreakdownProps {
  data: Record<string, number>;
  total: number;
}

export function CategoryBreakdown({ data, total }: CategoryBreakdownProps) {
  const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);

  if (entries.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Por Categoria</Text>
        <Text style={styles.empty}>Nenhum gasto registrado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Por Categoria</Text>
      {entries.map(([category, amount]) => {
        const percentage = total > 0 ? (amount / total) * 100 : 0;
        
        return (
          <View key={category} style={styles.item}>
            <View style={styles.header}>
              <Text style={styles.category}>{category}</Text>
              <Text style={styles.amount}>R$ {amount.toFixed(2)}</Text>
            </View>
            <View style={styles.barContainer}>
              <View style={[styles.bar, { width: `${percentage}%` }]} />
            </View>
            <Text style={styles.percentage}>{percentage.toFixed(1)}%</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.fontSize.lg,
    fontWeight: '700',
    marginBottom: theme.spacing.md,
  },
  empty: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
    textAlign: 'center',
    paddingVertical: theme.spacing.lg,
  },
  item: {
    marginBottom: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xs,
  },
  category: {
    color: theme.colors.text,
    fontSize: theme.fontSize.sm,
    fontWeight: '600',
  },
  amount: {
    color: theme.colors.accent,
    fontSize: theme.fontSize.sm,
    fontWeight: '700',
  },
  barContainer: {
    height: 8,
    backgroundColor: theme.colors.surfaceLight,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: theme.spacing.xs,
  },
  bar: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: 4,
  },
  percentage: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.xs,
  },
});
