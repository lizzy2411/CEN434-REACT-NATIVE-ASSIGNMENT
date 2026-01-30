import { useState } from 'react';

const SimpleTextEditor = () => {
  const [text, setText] = useState('');
  const [savedText, setSavedText] = useState('');

  const saveText = () => setSavedText(text);
  const clearText = () => {
    setText('');
    setSavedText('');
  };

  return (
    <div style={styles.container}>
      <textarea
        style={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your text here..."
      />
      <div style={styles.buttons}>
        <button style={styles.button} onClick={saveText}>Save</button>
        <button style={styles.button} onClick={clearText}>Clear</button>
      </div>
      <p style={styles.resultText}>Saved Text: {savedText}</p>
    </div>
  );
};

const styles = {
  container: {
    padding: '24px',
    maxWidth: '450px',
    margin: '20px auto',
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    fontFamily: 'sans-serif',
  },
  input: {
    width: '100%',
    height: '80px',
    borderColor: '#b0b0b0',
    borderWidth: '1.5px',
    borderStyle: 'solid',
    borderRadius: '8px',
    padding: '10px',
    fontSize: '17px',
    marginBottom: '18px',
    backgroundColor: '#fafbfc',
    boxSizing: 'border-box' as const,
    resize: 'vertical' as const,
  },
  buttons: {
    display: 'flex',
    justifyContent: 'space-between',
    marginVertical: '12px',
    gap: '10px',
  },
  button: {
    flex: 1,
    padding: '10px',
    backgroundColor: '#1a4d2e',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  resultText: {
    fontSize: '21px',
    fontWeight: 'bold' as const,
    color: '#1a4d2e',
    backgroundColor: '#e6f7ef',
    padding: '10px',
    borderRadius: '8px',
    marginTop: '10px',
    textAlign: 'center' as const,
    wordBreak: 'break-word' as const,
  },
};

export default SimpleTextEditor;