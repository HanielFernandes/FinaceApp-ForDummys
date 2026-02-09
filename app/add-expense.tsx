import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '@/components/ui/Input';
import { MoneyInput } from '@/components/ui/MoneyInput';
import { Button } from '@/components/ui/Button';
import { useFinance } from '@/hooks/useFinance';
import { theme } from '@/constants/theme';

export default function AddExpenseScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addExpense, categories } = useFinance();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('default');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ description: '', amount: '' });

  const handleSubmit = async () => {
    const newErrors = { description: '', amount: '' };
    let hasError = false;

    if (!description.trim()) {
      newErrors.description = 'Digite a descrição do gasto';
      hasError = true;
    }

    const numAmount = parseFloat(amount.replace(/\./g, '').replace(',', '.'));
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      newErrors.amount = 'Digite um valor válido';
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrors({ description: '', amount: '' });

    try {
      await addExpense(description.trim(), numAmount, selectedCategoryId);
      router.back();
    } catch (err) {
      setErrors({ ...newErrors, description: 'Erro ao adicionar gasto' });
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
          Registre um novo gasto e selecione a categoria correspondente.
        </Text>

        <Input
          label="Descrição"
          value={description}
          onChangeText={(text) => {
            setDescription(text);
            setErrors({ ...errors, description: '' });
          }}
          placeholder="Ex: Almoço, Uber, Cinema"
          error={errors.description}
          autoFocus
          maxLength={100}
        />

        <MoneyInput
          label="Valor"
          value={amount}
          onChangeValue={(text) => {
            setAmount(text);
            setErrors({ ...errors, amount: '' });
          }}
          error={errors.amount}
        />

        <View style={styles.categoryContainer}>
          <Text style={styles.categoryLabel}>Categoria</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {categories.map((category) => {
              const isSelected = selectedCategoryId === category.id;
              return (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.categoryChip,
                    isSelected && styles.categoryChipActive,
                  ]}
                  onPress={() => setSelectedCategoryId(category.id)}
                  activeOpacity={0.7}
                >
                  {isSelected && (
                    <Ionicons 
                      name="checkmark-circle" 
                      size={16} 
                      color={theme.colors.text}
                      style={styles.checkIcon}
                    />
                  )}
                  <Text
                    style={[
                      styles.categoryText,
                      isSelected && styles.categoryTextActive,
                    ]}
                  >
                    {category.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <Button
          title="Adicionar Gasto"
          onPress={handleSubmit}
          loading={loading}
          disabled={!description.trim() || !amount}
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
  categoryContainer: {
    marginBottom: theme.spacing.lg,
  },
  categoryLabel: {
    color: theme.colors.text,
    fontSize: theme.fontSize.sm,
    fontWeight: '500',
    marginBottom: theme.spacing.sm,
  },
  categoryScroll: {
    gap: theme.spacing.sm,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  categoryChipActive: {
    backgroundColor: theme.colors.primaryLight,
    borderColor: theme.colors.primaryLight,
  },
  checkIcon: {
    marginRight: theme.spacing.xs,
  },
  categoryText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: theme.colors.text,
  },
  button: {
    marginTop: theme.spacing.md,
  },
});
