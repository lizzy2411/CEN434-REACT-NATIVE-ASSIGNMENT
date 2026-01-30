import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';

const WeightConverter = ({ onBack }: any) => {
  const [kg, setKg] = useState('');
  const pounds = kg ? (parseFloat(kg) * 2.20462).toFixed(2) : '';

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Back to Menu</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Weight Converter</Text>

      <Text style={styles.label}>Enter weight in Kg: </Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={kg}
        onChangeText={(text: string) => setKg(text)}
        placeholder="0"
      />
      <Text style={styles.resultText}>Weight in Pounds: {pounds} lbs</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 24, marginTop: 60, marginHorizontal: 20, backgroundColor: '#fff', borderRadius: 16, elevation: 4 },
  backButton: { marginBottom: 20, alignSelf: 'flex-start' },
  backButtonText: { color: '#1a4d2e', fontWeight: 'bold', fontSize: 16 },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  label: { fontSize: 18, marginBottom: 10 },
  input: { height: 48, borderColor: '#b0b0b0', borderWidth: 1.5, borderRadius: 8, paddingHorizontal: 14, marginBottom: 18 },
  resultText: { fontSize: 21, fontWeight: 'bold', color: '#1a4d2e', backgroundColor: '#e6f7ef', padding: 10, borderRadius: 8, textAlign: 'center' },
});

export default WeightConverter;