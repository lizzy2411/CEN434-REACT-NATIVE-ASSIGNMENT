import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// These imports must match the filenames in your folder
import Calculator from './Calculator';
import NewsAggregator from './NewsAggregator';
import PersonalBudgetApp from './PersonalBudgetApp';
import SimpleTextEditor from './SimpleTextEditor';
import WeightConverter from './WeightConverter';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('menu');

  // Navigation Logic
  if (currentScreen === 'calculator') return <Calculator onBack={() => setCurrentScreen('menu')} />;
  if (currentScreen === 'weight') return <WeightConverter onBack={() => setCurrentScreen('menu')} />;
  if (currentScreen === 'editor') return <SimpleTextEditor onBack={() => setCurrentScreen('menu')} />;
  if (currentScreen === 'budget') return <PersonalBudgetApp onBack={() => setCurrentScreen('menu')} />;
  if (currentScreen === 'news') return <NewsAggregator onBack={() => setCurrentScreen('menu')} />;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>CEN434 Assignment Portal</Text>
        <Text style={styles.subtitle}>Mobile Application Dashboard</Text>
        
        <View style={styles.menu}>
          <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('calculator')}>
            <Text style={styles.buttonText}>Calculator Tool</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('weight')}>
            <Text style={styles.buttonText}>Weight Converter</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('editor')}>
            <Text style={styles.buttonText}>Simple Text Editor</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('budget')}>
            <Text style={styles.buttonText}>Personal Budget App</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('news')}>
            <Text style={styles.buttonText}>News Aggregator</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  scrollContainer: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1a4d2e', marginBottom: 5 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 40 },
  menu: { width: '85%', gap: 15 },
  button: { backgroundColor: '#1a4d2e', paddingVertical: 18, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 18 }
});