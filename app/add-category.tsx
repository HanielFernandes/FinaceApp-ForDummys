import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useFinance } from '@/hooks/useFinance';
import { theme } from '@/constants/theme';

export default function AddCategoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addCategory } = useFinance();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!name.trim()) {
      setError('Digite o nome da categoria');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await addCategory(name.trim());
      router.back();
    } catch (err) {
      setError('Erro ao adicionar categoria');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.description}>
          Crie uma categoria personalizada para organizar melhor seus gastos.
        </Text>

        <Input
          label="Nome da Categoria"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setError('');
          }}
          placeholder="Ex: Alimentação, Transporte, Lazer"
          error={error}
          autoFocus
          maxLength={50}
        />

        <Button
          title="Adicionar Categoria"
          onPress={handleSubmit}
          loading={loading}
          disabled={!name.trim()}
          style={styles.button}
        />
      </ScrollView>
    </KeyboardAvoidingView>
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
  description: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
    marginBottom: theme.spacing.xl,
    lineHeight: 20,
  },
  button: {
    marginTop: theme.spacing.md,
  },
});
