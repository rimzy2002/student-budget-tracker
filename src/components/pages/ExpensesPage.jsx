import React, { useState } from 'react';

function ExpensesPage({ transactions, addTransaction }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;
    addTransaction({
      type: 'expense',
      description,
      amount: parseFloat(amount),
      date: new Date().toISOString().slice(0, 10),
    });
    setDescription('');
    setAmount('');
  };

  const expenseTransactions = transactions.filter(t => t.type === 'expense');

  return (
    <div>
      <h2>Manage Expenses</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Expense Description"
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
        <button type="submit">Add Expense</button>
      </form>
      
      <h3>Expense History</h3>
      <ul>
        {expenseTransactions.map(t => (
          <li key={t.id}>
            {t.date}: {t.description} - ${t.amount.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpensesPage;