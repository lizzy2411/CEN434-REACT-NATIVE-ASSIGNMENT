import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';

const Calculator = ({ onBack }: any) => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState<number | string>('null');

  const calculate = (operation: string) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) return;

    switch (operation) {
      case '+': setResult(a + b); break;
      case '-': setResult(a - b); break;
      case '*': setResult(a * b); break;
      case '/': setResult(b !== 0 ? a / b : 'Error'); break;
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Back to Menu</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Calculator</Text>

      <TextInput 
        style={styles.input} 
        keyboardType="numeric" 
        value={num1} 
        onChangeText={setNum1} 
        placeholder="First number" 
      />
      <TextInput 
        style={styles.input} 
        keyboardType="numeric" 
        value={num2} 
        onChangeText={setNum2} 
        placeholder="Second number" 
      />
      
      <View style={styles.buttons}>
        <Button title="+" onPress={() => calculate('+')} />
        <Button title="-" onPress={() => calculate('-')} />
        <Button title="*" onPress={() => calculate('*')} />
        <Button title="/" onPress={() => calculate('/')} />
      </View>

      <Text style={styles.resultText}>Result: {result}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 24, marginTop: 60, marginHorizontal: 20, backgroundColor: '#fff', borderRadius: 16, elevation: 4 },
  backButton: { marginBottom: 20, alignSelf: 'flex-start' },
  backButtonText: { color: '#1a4d2e', fontWeight: 'bold', fontSize: 16 },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { height: 48, borderColor: '#b0b0b0', borderWidth: 1.5, borderRadius: 8, paddingHorizontal: 14, marginBottom: 18 },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 },
  resultText: { fontSize: 21, fontWeight: 'bold', color: '#1a4d2e', backgroundColor: '#e6f7ef', padding: 10, borderRadius: 8, textAlign: 'center' },
});

export default Calculator;