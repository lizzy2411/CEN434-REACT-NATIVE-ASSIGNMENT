import { useEffect, useState } from 'react';

interface Expense {
  id: number;
  desc: string;
  amount: number;
}

const PersonalBudgetApp = () => {
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    setBalance(income - totalExpenses);
  }, [income, expenses]);

  const addExpense = () => {
    if (description && amount) {
      setExpenses([...expenses, { id: Date.now(), desc: description, amount: parseFloat(amount) }]);
      setDescription('');
      setAmount('');
    }
  };

  const fetchBankTransactions = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await response.json();
      const newExpenses = data.slice(0, 3).map((item: any, index: number) => ({
        id: Date.now() + index,
        desc: `Transaction ${item.id}`,
        amount: Math.random() * 100,
      }));
      setExpenses(prevExpenses => [...prevExpenses, ...newExpenses]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Personal Budget App</h2>
      
      <input
        style={styles.input}
        type="number"
        placeholder="Enter monthly income"
        value={income === 0 ? '' : income}
        onChange={(e) => setIncome(parseFloat(e.target.value) || 0)}
      />

      <div style={styles.balance}>Balance: ₦{balance.toFixed(2)}</div>

      <input
        style={styles.input}
        placeholder="Expense description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        style={styles.input}
        type="number"
        placeholder="Expense amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <div style={styles.buttonRow}>
        <button style={styles.button} onClick={addExpense}>Add Expense</button>
        <button style={styles.button} onClick={fetchBankTransactions}>Fetch Transactions</button>
      </div>

      <div style={styles.expenseList}>
        {expenses.map((item) => (
          <div key={item.id} style={styles.expenseItem}>
            <span>{item.desc}</span>
            <span style={styles.expenseAmount}>₦{item.amount.toFixed(2)}</span>
          </div>
        ))}
      </div>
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
  title: {
    fontSize: '24px',
    fontWeight: 'bold' as const,
    marginBottom: '16px',
    textAlign: 'center' as const,
    color: '#1a4d2e',
  },
  input: {
    display: 'block',
    width: '100%',
    height: '40px',
    borderColor: '#b0b0b0',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: '8px',
    padding: '0 10px',
    fontSize: '16px',
    marginBottom: '12px',
    boxSizing: 'border-box' as const,
  },
  balance: {
    fontSize: '20px',
    fontWeight: 'bold' as const,
    color: '#1a4d2e',
    backgroundColor: '#e6f7ef',
    padding: '10px',
    borderRadius: '8px',
    marginBottom: '16px',
    textAlign: 'center' as const,
  },
  buttonRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
    marginVertical: '12px',
  },
  button: {
    flex: 1,
    padding: '10px',
    backgroundColor: '#1a4d2e',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  expenseList: {
    marginTop: '16px',
  },
  expenseItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #ccc',
  },
  expenseAmount: {
    fontWeight: 'bold' as const,
  },
};

export default PersonalBudgetApp;