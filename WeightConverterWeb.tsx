import { useState } from 'react';

const WeightConverter = () => {
  const [kg, setKg] = useState('');
  const pounds = kg ? (parseFloat(kg) * 2.20462).toFixed(2) : '';

  return (
    <div style={styles.container}>
      <label style={styles.label}>Enter weight in Kg: </label>
      <input
        style={styles.input}
        type="number"
        value={kg}
        onChange={(e) => setKg(e.target.value)}
      />
      <div style={styles.resultText}>Weight in Pounds: {pounds} lbs</div>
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
  label: {
    display: 'block',
    fontSize: '19px',
    marginBottom: '12px',
    fontWeight: '600' as const,
    color: '#2a2a2a',
  },
  input: {
    display: 'block',
    width: '100%',
    height: '48px',
    borderColor: '#b0b0b0',
    borderWidth: '1.5px',
    borderStyle: 'solid',
    borderRadius: '8px',
    padding: '0 14px',
    fontSize: '17px',
    marginBottom: '18px',
    backgroundColor: '#fafbfc',
    boxSizing: 'border-box' as const,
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
  },
};

export default WeightConverter;