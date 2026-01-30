import { useState } from 'react';
const Calculator = () => {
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
    <div style={{ padding: '20px', textAlign: 'center', border: '1px solid #ccc', borderRadius: '8px' }}>
      <input 
        type="number" 
        style={{ display: 'block', margin: '10px auto', padding: '8px' }}
        value={num1} 
        onChange={(e) => setNum1(e.target.value)} 
        placeholder="First Number" 
      />
      <input 
        type="number" 
        style={{ display: 'block', margin: '10px auto', padding: '8px' }}
        value={num2} 
        onChange={(e) => setNum2(e.target.value)} 
        placeholder="Second Number" 
      />
      <div style={{ margin: '20px' }}>
        <button onClick={() => calculate('+')} style={{ margin: '5px', padding: '10px 20px' }}>+</button>
        <button onClick={() => calculate('-')} style={{ margin: '5px', padding: '10px 20px' }}>-</button>
        <button onClick={() => calculate('*')} style={{ margin: '5px', padding: '10px 20px' }}>*</button>
        <button onClick={() => calculate('/')} style={{ margin: '5px', padding: '10px 20px' }}>/</button>
      </div>
      <h3 style={{ color: '#1a4d2e' }}>Result: {result}</h3>
    </div>
  );
};

export default Calculator;