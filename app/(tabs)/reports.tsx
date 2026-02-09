import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatsCard } from '@/components/feature/StatsCard';
import { CategoryBreakdown } from '@/components/feature/CategoryBreakdown';
import { useStats } from '@/hooks/useStats';
import { exportService } from '@/services/exportService';
import { theme } from '@/constants/theme';

type Period = 'daily' | 'weekly' | 'monthly' | 'annual';

export default function ReportsScreen() {
  const insets = useSafeAreaInsets();
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('monthly');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const { dailyStats, weeklyStats, monthlyStats, annualStats, getStatsForPeriod } = useStats();

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  const [exporting, setExporting] = useState(false);

  const periods: { key: Period; label: string }[] = [
    { key: 'daily', label: 'Diário' },
    { key: 'weekly', label: 'Semanal' },
    { key: 'monthly', label: 'Mensal' },
    { key: 'annual', label: 'Anual' },
  ];

  const getStats = () => {
    if (selectedPeriod === 'annual') {
      return getStatsForPeriod('annual', selectedYear);
    }
    
    switch (selectedPeriod) {
      case 'daily':
        return dailyStats;
      case 'weekly':
        return weeklyStats;
      case 'monthly':
        return monthlyStats;
      default:
        return monthlyStats;
    }
  };

  const stats = getStats();

  const handleExportCSV = async () => {
    setExporting(true);
    try {
      await exportService.exportToCSV(
        periods.find(p => p.key === selectedPeriod)?.label || 'Relatório',
        selectedPeriod === 'annual' ? selectedYear : undefined,
        stats,
        stats.byCategory
      );
    } catch (error) {
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      await exportService.exportToPDF(
        periods.find(p => p.key === selectedPeriod)?.label || 'Relatório',
        selectedPeriod === 'annual' ? selectedYear : undefined,
        stats,
        stats.byCategory
      );
    } catch (error) {
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Relatórios</Text>
          <Text style={styles.subtitle}>Análise de gastos</Text>
        </View>

        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.key}
              style={[
                styles.periodButton,
                selectedPeriod === period.key && styles.periodButtonActive,
              ]}
              onPress={() => setSelectedPeriod(period.key)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedPeriod === period.key && styles.periodTextActive,
                ]}
              >
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedPeriod === 'annual' && (
          <View style={styles.yearSelector}>
            <Text style={styles.yearLabel}>Ano:</Text>
            <View style={styles.yearButtons}>
              {years.map((year) => (
                <TouchableOpacity
                  key={year}
                  style={[
                    styles.yearButton,
                    selectedYear === year && styles.yearButtonActive,
                  ]}
                  onPress={() => setSelectedYear(year)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.yearText,
                      selectedYear === year && styles.yearTextActive,
                    ]}
                  >
                    {year}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {stats.balance !== undefined && stats.balance > 0 && (
          <View style={styles.balanceCard}>
            <View style={styles.balanceRow}>
              <Text style={styles.balanceLabel}>Saldo do Período:</Text>
              <Text style={styles.balanceValue}>R$ {stats.balance.toFixed(2)}</Text>
            </View>
            <View style={styles.balanceRow}>
              <Text style={styles.balanceLabel}>Total de Gastos:</Text>
              <Text style={styles.expenseValue}>R$ {stats.total.toFixed(2)}</Text>
            </View>
            <View style={[styles.balanceRow, styles.balanceRowTotal]}>
              <Text style={styles.balanceLabelTotal}>Saldo Restante:</Text>
              <Text style={[
                styles.balanceValueTotal,
                (stats.remaining || 0) < 0 && styles.negativeValue
              ]}>
                R$ {(stats.remaining || 0).toFixed(2)}
              </Text>
            </View>
          </View>
        )}

        <StatsCard
          title="Total do Período"
          value={`R$ ${stats.total.toFixed(2)}`}
          count={stats.count}
        />

        <CategoryBreakdown data={stats.byCategory} total={stats.total} />

        <View style={styles.exportContainer}>
          <Text style={styles.exportTitle}>Exportar Relatório</Text>
          <View style={styles.exportButtons}>
            <TouchableOpacity
              style={styles.exportButton}
              onPress={handleExportCSV}
              disabled={exporting}
              activeOpacity={0.7}
            >
              <Ionicons name="document-text" size={20} color={theme.colors.text} />
              <Text style={styles.exportButtonText}>CSV</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.exportButton}
              onPress={handleExportPDF}
              disabled={exporting}
              activeOpacity={0.7}
            >
              <Ionicons name="document" size={20} color={theme.colors.text} />
              <Text style={styles.exportButtonText}>PDF</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.fontSize.xxl,
    fontWeight: '700',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.md,
    marginTop: theme.spacing.xs,
  },
  periodSelector: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  periodButton: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primaryLight,
  },
  periodText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.xs,
    fontWeight: '600',
  },
  periodTextActive: {
    color: theme.colors.text,
  },
  yearSelector: {
    marginBottom: theme.spacing.lg,
  },
  yearLabel: {
    color: theme.colors.text,
    fontSize: theme.fontSize.sm,
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  yearButtons: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    flexWrap: 'wrap',
  },
  yearButton: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  yearButtonActive: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primaryLight,
  },
  yearText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
    fontWeight: '600',
  },
  yearTextActive: {
    color: theme.colors.text,
  },
  balanceCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  balanceRowTotal: {
    borderBottomWidth: 0,
    paddingTop: theme.spacing.md,
    marginTop: theme.spacing.xs,
    borderTopWidth: 2,
    borderTopColor: theme.colors.primaryLight,
  },
  balanceLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
  },
  balanceValue: {
    color: theme.colors.success,
    fontSize: theme.fontSize.md,
    fontWeight: '700',
  },
  expenseValue: {
    color: theme.colors.danger,
    fontSize: theme.fontSize.md,
    fontWeight: '700',
  },
  balanceLabelTotal: {
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
    fontWeight: '600',
  },
  balanceValueTotal: {
    color: theme.colors.accent,
    fontSize: theme.fontSize.lg,
    fontWeight: '700',
  },
  negativeValue: {
    color: theme.colors.danger,
  },
  exportContainer: {
    marginTop: theme.spacing.xl,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  exportTitle: {
    color: theme.colors.text,
    fontSize: theme.fontSize.lg,
    fontWeight: '700',
    marginBottom: theme.spacing.md,
  },
  exportButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  exportButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primaryLight,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  exportButtonText: {
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
    fontWeight: '600',
  },
});
