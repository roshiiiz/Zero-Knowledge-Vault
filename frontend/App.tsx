import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TouchableOpacity, Text } from 'react-native';

import { ThemeProvider, useTheme } from './src/providers/ThemeProvider';
import { VaultView } from './src/views/VaultView';

const Stack = createNativeStackNavigator();

const ThemeToggleButton = () => {
  const { isDark, toggleTheme, theme } = useTheme();
  return (
    <TouchableOpacity onPress={toggleTheme} style={{ marginRight: 16 }}>
      <Text style={{ color: theme.primary, fontWeight: 'bold' }}>
        {isDark ? 'LIGHT' : 'DARK'}
      </Text>
    </TouchableOpacity>
  );
};

const AppNavigator = () => {
  const { theme } = useTheme();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.surface,
          },
          headerTintColor: theme.text,
          headerRight: () => <ThemeToggleButton />,
        }}
      >
        <Stack.Screen 
          name="Vault" 
          component={VaultView} 
          options={{ title: 'Zero-Knowledge Vault' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
