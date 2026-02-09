import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card } from '@/components/ui/Card';
import { StatsCard } from '@/components/feature/StatsCard';
import { useStats } from '@/hooks/useStats';
import { theme } from '@/constants/theme';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { dailyStats, monthlyStats } = useStats();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Finanças</Text>
          <Text style={styles.subtitle}>Controle seus gastos</Text>
        </View>

        <View style={styles.statsRow}>
          <StatsCard 
            title="Hoje" 
            value={`R$ ${dailyStats.total.toFixed(2)}`}
            count={dailyStats.count}
          />
          <View style={styles.spacing} />
          <StatsCard 
            title="Este Mês" 
            value={`R$ ${monthlyStats.total.toFixed(2)}`}
            count={monthlyStats.count}
          />
        </View>

        <View style={styles.cardsContainer}>
          <Card
            title="Categorias"
            icon="pricetags"
            onPress={() => router.push('/categories-menu')}
          />
          
          <Card
            title="Ver Relatórios"
            icon="bar-chart"
            onPress={() => router.push('/reports')}
            style={styles.cardSpacing}
          />
          
          <Card
            title="Adicionar Gasto"
            icon="wallet"
            onPress={() => router.push('/add-expense')}
            style={styles.cardSpacing}
          />
          
          <Card
            title="Saldo"
            icon="cash"
            onPress={() => router.push('/add-balance')}
            style={styles.cardSpacing}
          />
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
  statsRow: {
    flexDirection: 'row',
    marginBottom: theme.spacing.xl,
  },
  spacing: {
    width: theme.spacing.md,
  },
  cardsContainer: {
    gap: theme.spacing.md,
  },
  cardSpacing: {
    marginTop: theme.spacing.md,
  },
});
