import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';
import { MoneyInput } from '@/components/ui/MoneyInput';
import { Button } from '@/components/ui/Button';
import { useFinance } from '@/hooks/useFinance';
import { theme } from '@/constants/theme';

export default function AddBalanceScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addBalance } = useFinance();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ description: '', amount: '' });

  const handleSubmit = async () => {
    const newErrors = { description: '', amount: '' };
    let hasError = false;

    if (!description.trim()) {
      newErrors.description = 'Digite a descrição do saldo';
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
      await addBalance(description.trim(), numAmount);
      router.back();
    } catch (err) {
      setErrors({ ...newErrors, description: 'Erro ao adicionar saldo' });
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
          Adicione um valor ao seu saldo para acompanhar quanto você tem disponível.
        </Text>

        <Input
          label="Descrição"
          value={description}
          onChangeText={(text) => {
            setDescription(text);
            setErrors({ ...errors, description: '' });
          }}
          placeholder="Ex: Salário, Freelance, Mesada"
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

        <Button
          title="Adicionar Saldo"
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
  button: {
    marginTop: theme.spacing.md,
  },
});
