import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';
import { useVaultViewModel } from '../viewmodels/VaultViewModel';

export const VaultView = () => {
  const { theme } = useTheme();
  const { items, isLoading, storeItem } = useVaultViewModel();
  const [inputText, setInputText] = useState('');

  const handleStore = () => {
    if (inputText.trim()) {
      storeItem(inputText);
      setInputText('');
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={[styles.itemCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Text style={[styles.itemText, { color: theme.text }]}>{item.plaintext}</Text>
      <Text style={[styles.itemDate, { color: theme.textSecondary }]}>
        Decrypted locally at {new Date().toLocaleTimeString()}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.inputSection}>
        <TextInput
          style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
          placeholder="Enter secret to encrypt locally..."
          placeholderTextColor={theme.textSecondary}
          value={inputText}
          onChangeText={setInputText}
          secureTextEntry
        />
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: theme.primary, opacity: isLoading || !inputText ? 0.5 : 1 }]}
          onPress={handleStore}
          disabled={isLoading || !inputText}
        >
          {isLoading ? (
            <ActivityIndicator color={theme.background} />
          ) : (
            <Text style={[styles.btnText, { color: theme.background }]}>ENCRYPT & STORE</Text>
          )}
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>YOUR SECURE VAULT</Text>

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={{ color: theme.textSecondary }}>No decrypted items found.</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputSection: {
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    fontFamily: 'monospace',
  },
  btn: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginHorizontal: 20,
    marginBottom: 10,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  itemCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
  },
  itemText: {
    fontSize: 16,
    fontFamily: 'monospace',
    marginBottom: 8,
  },
  itemDate: {
    fontSize: 10,
    fontStyle: 'italic',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
});
