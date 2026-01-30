import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';

// Added { onBack } prop to allow navigation back to the main menu
const SimpleTextEditor = ({ onBack }: { onBack: () => void }) => {
  const [text, setText] = useState('');
  const [savedText, setSavedText] = useState('');

  const saveText = () => setSavedText(text);
  const clearText = () => {
    setText('');
    setSavedText('');
  };

  return (
    <View style={styles.container}>
      {/* Back Button for mobile navigation */}
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Back to Menu</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Simple Text Editor</Text>

      <TextInput
        style={styles.input}
        multiline
        value={text}
        onChangeText={(newText: string) => setText(newText)}
        placeholder="Type your text here..."
      />
      
      <View style={styles.buttons}>
        <Button title="Save" onPress={saveText} />
        <Button title="Clear" onPress={clearText} />
      </View>

      <View style={styles.resultContainer}>
        <Text style={styles.resultLabel}>Saved Text:</Text>
        <Text style={styles.resultText}>{savedText || 'No text saved yet'}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    marginTop: 60, // Added margin for mobile status bar space
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    marginBottom: 24,
  },
  backButton: {
    marginBottom: 15,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: '#1a4d2e',
    fontWeight: 'bold',
    fontSize: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    height: 120, // Increased height for multiline text
    borderColor: '#b0b0b0',
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 17,
    marginBottom: 18,
    backgroundColor: '#fafbfc',
    textAlignVertical: 'top', // Ensures text starts at the top on Android
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e6f7ef',
    borderRadius: 8,
  },
  resultLabel: {
    fontSize: 14,
    color: '#1a4d2e',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  resultText: {
    fontSize: 18,
    color: '#333',
    fontStyle: 'italic',
  },
});

export default SimpleTextEditor;