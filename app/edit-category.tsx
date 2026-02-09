import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useFinance } from '@/hooks/useFinance';
import { theme } from '@/constants/theme';

export default function EditCategoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const { updateCategory, deleteCategory } = useFinance();
  
  const categoryId = params.id as string;
  const categoryName = decodeURIComponent(params.name as string);
  
  const [name, setName] = useState(categoryName);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUpdate = async () => {
    if (!name.trim()) {
      setError('Digite o nome da categoria');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await updateCategory(categoryId, name.trim());
      router.back();
    } catch (err) {
      setError('Erro ao atualizar categoria');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Excluir Categoria',
      `Tem certeza que deseja excluir a categoria "${categoryName}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            try {
              await deleteCategory(categoryId);
              router.back();
            } catch (err) {
              setError('Erro ao excluir categoria');
              setLoading(false);
            }
          },
        },
      ]
    );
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
          Edite o nome da categoria ou exclua se não precisar mais dela.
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
          title="Atualizar Categoria"
          onPress={handleUpdate}
          loading={loading}
          disabled={!name.trim()}
          style={styles.button}
        />

        <Button
          title="Excluir Categoria"
          onPress={handleDelete}
          variant="secondary"
          disabled={loading}
          style={[styles.button, styles.deleteButton]}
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
  deleteButton: {
    borderColor: theme.colors.danger,
  },
});
