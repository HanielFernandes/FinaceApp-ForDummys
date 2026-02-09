import { Stack } from 'expo-router';
import { FinanceProvider } from '@/contexts/FinanceContext';

export default function RootLayout() {
  return (
    <FinanceProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="add-category" 
          options={{ 
            headerShown: true,
            presentation: 'modal',
            title: 'Nova Categoria',
            headerStyle: { backgroundColor: '#0A0E1A' },
            headerTintColor: '#FFFFFF',
          }} 
        />
        <Stack.Screen 
          name="add-expense" 
          options={{ 
            headerShown: true,
            presentation: 'modal',
            title: 'Novo Gasto',
            headerStyle: { backgroundColor: '#0A0E1A' },
            headerTintColor: '#FFFFFF',
          }} 
        />
        <Stack.Screen 
          name="add-balance" 
          options={{ 
            headerShown: true,
            presentation: 'modal',
            title: 'Adicionar Saldo',
            headerStyle: { backgroundColor: '#0A0E1A' },
            headerTintColor: '#FFFFFF',
          }} 
        />
        <Stack.Screen 
          name="categories-menu" 
          options={{ 
            headerShown: true,
            presentation: 'modal',
            title: 'Categorias',
            headerStyle: { backgroundColor: '#0A0E1A' },
            headerTintColor: '#FFFFFF',
          }} 
        />
        <Stack.Screen 
          name="categories-list" 
          options={{ 
            headerShown: true,
            presentation: 'modal',
            title: 'Ver Categorias',
            headerStyle: { backgroundColor: '#0A0E1A' },
            headerTintColor: '#FFFFFF',
          }} 
        />
        <Stack.Screen 
          name="edit-category" 
          options={{ 
            headerShown: true,
            presentation: 'modal',
            title: 'Editar Categoria',
            headerStyle: { backgroundColor: '#0A0E1A' },
            headerTintColor: '#FFFFFF',
          }} 
        />
      </Stack>
    </FinanceProvider>
  );
}
