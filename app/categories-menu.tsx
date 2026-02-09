import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card } from '@/components/ui/Card';
import { theme } from '@/constants/theme';

export default function CategoriesMenuScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 60 }]}>
      <View style={styles.content}>
        <Card
          title="Adicionar Categoria"
          icon="add-circle"
          onPress={() => router.push('/add-category')}
        />
        
        <Card
          title="Ver Categorias"
          icon="list"
          onPress={() => router.push('/categories-list')}
          style={styles.cardSpacing}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
  },
  cardSpacing: {
    marginTop: theme.spacing.md,
  },
});
