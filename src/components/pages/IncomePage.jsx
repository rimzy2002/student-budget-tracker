import React, { useState } from 'react';

function IncomePage({ transactions, addTransaction }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;
    addTransaction({
      type: 'income',
      description,
      amount: parseFloat(amount),
      date: new Date().toISOString().slice(0, 10), // a YYYY-MM-DD
    });
    setDescription('');
    setAmount('');
  };
  
  const incomeTransactions = transactions.filter(t => t.type === 'income');

  return (
    <div>
      <h2>Manage Income</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Income Source"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button type="submit">Add Income</button>
      </form>
      
      <h3>Income History</h3>
      <ul>
        {incomeTransactions.map(t => (
          <li key={t.id}>
            {t.date}: {t.description} - ${t.amount.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default IncomePage;