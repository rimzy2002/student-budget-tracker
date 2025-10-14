import React, { useState } from 'react';
// We will create the pages as components
import HomePage from './pages/HomePage';
import ExpensesPage from './pages/ExpensesPage';
import IncomePage from './pages/IncomePage';

function Dashboard({ onLogout, isDarkMode, toggleDarkMode }) {
  const [activePage, setActivePage] = useState('Home');

  // Centralized state for transactions
  const [transactions, setTransactions] = useState([
    // Sample Data
    { id: 1, type: 'income', description: 'Internship Stipend', amount: 500, date: '2025-10-01' },
    { id: 2, type: 'expense', description: 'Books', amount: 50, date: '2025-10-02' },
    { id: 3, type: 'expense', description: 'Lunch', amount: 10, date: '2025-10-14' },
    { id: 4, type: 'income', description: 'Freelance Project', amount: 200, date: '2025-09-20' },
  ]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, { ...transaction, id: Date.now() }]);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <HomePage transactions={transactions} />;
      case 'Expenses':
        return <ExpensesPage transactions={transactions} addTransaction={addTransaction} />;
      case 'Income':
        return <IncomePage transactions={transactions} addTransaction={addTransaction} />;
      case 'Notifications':
        return <div><h2>Notifications</h2><p>No new notifications.</p></div>;
      default:
        return <HomePage transactions={transactions} />;
    }
  };

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>Budget Tracker</h1>
        <div className="header-controls">
          <label className="toggle-switch">
            <input type="checkbox" checked={isDarkMode} onChange={toggleDarkMode} />
            <span className="slider"></span>
          </label>
          <button onClick={onLogout}>Logout</button>
        </div>
      </header>
      <main className="main-content">
        <aside className="sidebar">
          <nav>
            <ul>
              <li className={activePage === 'Home' ? 'active' : ''} onClick={() => setActivePage('Home')}>Home</li>
              <li className={activePage === 'Expenses' ? 'active' : ''} onClick={() => setActivePage('Expenses')}>Expenses</li>
              <li className={activePage === 'Income' ? 'active' : ''} onClick={() => setActivePage('Income')}>Income</li>
              <li className={activePage === 'Notifications' ? 'active' : ''} onClick={() => setActivePage('Notifications')}>Notifications</li>
            </ul>
          </nav>
        </aside>
        <div className="page-content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;