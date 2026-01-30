import React, { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';

const PersonalBudgetApp = ({ onBack }: any) => {
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    setBalance(income - total);
  }, [income, expenses]);

  const addExpense = () => {
    if (description && amount) {
      setExpenses([...expenses, { id: Date.now(), desc: description, amount: parseFloat(amount) }]);
      setDescription('');
      setAmount('');
    }
  };

  const renderExpense = ({ item }: any) => (
    <View style={styles.expenseItem}>
      <Text>{item.desc}</Text>
      <Text>₦{item.amount.toFixed(2)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Back to Menu</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Budget App</Text>
      <TextInput
        style={styles.input}
        placeholder="Income"
        keyboardType="numeric"
        onChangeText={(text: any) => setIncome(parseFloat(text) || 0)}
      />
      <Text style={styles.balance}>Balance: ₦{balance.toFixed(2)}</Text>
      <TextInput style={styles.input} placeholder="Description" value={description} onChangeText={setDescription} />
      <TextInput style={styles.input} placeholder="Amount" keyboardType="numeric" value={amount} onChangeText={setAmount} />
      <Button title="Add Expense" onPress={addExpense} />
      <FlatList data={expenses} keyExtractor={(item: any) => item.id.toString()} renderItem={renderExpense} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 24, marginTop: 50, marginHorizontal: 20, backgroundColor: '#fff', borderRadius: 16 },
  backButton: { marginBottom: 10 },
  backButtonText: { color: '#1a4d2e', fontWeight: 'bold' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#1a4d2e' },
  input: { height: 48, borderColor: '#ccc', borderWidth: 1, borderRadius: 8, paddingHorizontal: 10, marginBottom: 10 },
  balance: { fontSize: 20, fontWeight: 'bold', color: '#1a4d2e', textAlign: 'center' },
  expenseItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }
});

export default PersonalBudgetApp;