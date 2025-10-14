import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function HomePage({ transactions }) {
    // This is a simplified chart logic. A real app would have more complex data filtering.
    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
        datasets: [
            {
                label: 'Income',
                data: [100, 200, 150, 300, 250, 400, 350, 500, 450, 700], // Sample data
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1
            },
            {
                label: 'Expenses',
                data: [50, 70, 60, 120, 100, 150, 130, 200, 180, 60], // Sample data
                borderColor: 'rgb(255, 99, 132)',
                tension: 0.1
            }
        ]
    };
    
    // Calculate total income and expenses
    const totalIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpense;

    return (
        <div>
            <h2>Dashboard</h2>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                <div style={{border: '1px solid #ccc', padding: '20px', borderRadius: '8px'}}>
                    <h3>Total Income</h3>
                    <p style={{color: 'green', fontSize: '24px'}}>${totalIncome.toFixed(2)}</p>
                </div>
                <div style={{border: '1px solid #ccc', padding: '20px', borderRadius: '8px'}}>
                    <h3>Total Expenses</h3>
                    <p style={{color: 'red', fontSize: '24px'}}>${totalExpense.toFixed(2)}</p>
                </div>
                <div style={{border: '1px solid #ccc', padding: '20px', borderRadius: '8px'}}>
                    <h3>Balance</h3>
                    <p style={{fontSize: '24px'}}>${balance.toFixed(2)}</p>
                </div>
            </div>
            
            <h3>Financial Summary (Yearly)</h3>
            {/* Add buttons for 1-day, 1-month, 1-year options here */}
            <Line data={chartData} />
        </div>
    );
}

export default HomePage;