import React, { useState } from 'react';

const Finance = () => {
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: 'Grocery Shopping',
      amount: -125.50,
      category: 'food',
      date: '2024-05-15',
      member: 'John Smith',
      description: 'Weekly grocery shopping at Walmart'
    },
    {
      id: 2,
      title: 'Salary',
      amount: 3500.00,
      category: 'income',
      date: '2024-05-01',
      member: 'John Smith',
      description: 'Monthly salary payment'
    },
    {
      id: 3,
      title: 'Electric Bill',
      amount: -85.30,
      category: 'utilities',
      date: '2024-05-10',
      member: 'Jane Smith',
      description: 'Monthly electricity bill'
    },
    {
      id: 4,
      title: 'Family Dinner',
      amount: -45.75,
      category: 'entertainment',
      date: '2024-05-12',
      member: 'Mike Johnson',
      description: 'Dinner at restaurant'
    }
  ]);

  const [showAddTransaction, setShowAddTransaction] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    title: '',
    amount: '',
    category: 'food',
    date: new Date().toISOString().split('T')[0],
    member: '',
    description: ''
  });

  const categories = {
    food: { icon: '🍽️', color: 'bg-orange-100 text-orange-800', name: 'Food & Dining' },
    income: { icon: '💰', color: 'bg-green-100 text-green-800', name: 'Income' },
    utilities: { icon: '⚡', color: 'bg-yellow-100 text-yellow-800', name: 'Utilities' },
    entertainment: { icon: '🎬', color: 'bg-purple-100 text-purple-800', name: 'Entertainment' },
    healthcare: { icon: '🏥', color: 'bg-red-100 text-red-800', name: 'Healthcare' },
    transportation: { icon: '🚗', color: 'bg-blue-100 text-blue-800', name: 'Transportation' },
    other: { icon: '📝', color: 'bg-gray-100 text-gray-800', name: 'Other' }
  };

  const familyMembers = ['John Smith', 'Jane Smith', 'Mike Johnson', 'Sarah Johnson'];

  const totalIncome = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const balance = totalIncome - totalExpenses;

  const handleAddTransaction = (e) => {
    e.preventDefault();
    const transaction = {
      id: Date.now(),
      ...newTransaction,
      amount: parseFloat(newTransaction.amount)
    };
    setTransactions([...transactions, transaction]);
    setNewTransaction({
      title: '',
      amount: '',
      category: 'food',
      date: new Date().toISOString().split('T')[0],
      member: '',
      description: ''
    });
    setShowAddTransaction(false);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const recentTransactions = transactions
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 10);

  return (
    <div className="p-4">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Family Finance</h2>
            <p className="text-gray-600">Track and manage your family's financial activities</p>
          </div>
          <button
            onClick={() => setShowAddTransaction(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
          >
            <span>+</span>
            <span>Add Transaction</span>
          </button>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Income</p>
              <p className="text-2xl font-semibold text-green-600">{formatCurrency(totalIncome)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-xl">💰</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Expenses</p>
              <p className="text-2xl font-semibold text-red-600">{formatCurrency(totalExpenses)}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-red-600 text-xl">💸</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Balance</p>
              <p className={`text-2xl font-semibold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(balance)}
              </p>
            </div>
            <div className={`w-12 h-12 ${balance >= 0 ? 'bg-green-100' : 'bg-red-100'} rounded-full flex items-center justify-center`}>
              <span className={`${balance >= 0 ? 'text-green-600' : 'text-red-600'} text-xl`}>
                {balance >= 0 ? '📈' : '📉'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showAddTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">Add Transaction</h3>
            <form onSubmit={handleAddTransaction} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={newTransaction.title}
                  onChange={(e) => setNewTransaction({...newTransaction, title: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                <input
                  type="number"
                  step="0.01"
                  value={newTransaction.amount}
                  onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={newTransaction.category}
                  onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {Object.entries(categories).map(([key, category]) => (
                    <option key={key} value={key}>{category.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={newTransaction.date}
                  onChange={(e) => setNewTransaction({...newTransaction, date: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Family Member</label>
                <select
                  value={newTransaction.member}
                  onChange={(e) => setNewTransaction({...newTransaction, member: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select member</option>
                  {familyMembers.map(member => (
                    <option key={member} value={member}>{member}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newTransaction.description}
                  onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Add Transaction
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddTransaction(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Recent Transactions</h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {recentTransactions.length === 0 ? (
            <div className="p-8 text-center">
              <div className="text-4xl mb-2">💳</div>
              <p className="text-gray-500">No transactions recorded yet</p>
            </div>
          ) : (
            recentTransactions.map(transaction => (
              <div key={transaction.id} className="p-4 hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${categories[transaction.category].color}`}>
                      <span className="text-lg">{categories[transaction.category].icon}</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">{transaction.title}</h4>
                      <p className="text-sm text-gray-600">{transaction.member} • {formatDate(transaction.date)}</p>
                      {transaction.description && (
                        <p className="text-sm text-gray-500 mt-1">{transaction.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount >= 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                    </p>
                    <p className="text-sm text-gray-500">{categories[transaction.category].name}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Expense Categories</h3>
        <div className="space-y-3">
          {Object.entries(categories).filter(([key]) => key !== 'income').map(([key, category]) => {
            const categoryTotal = transactions
              .filter(t => t.category === key && t.amount < 0)
              .reduce((sum, t) => sum + Math.abs(t.amount), 0);
            
            const percentage = totalExpenses > 0 ? (categoryTotal / totalExpenses) * 100 : 0;
            
            return (
              <div key={key} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${category.color}`}>
                    <span className="text-sm">{category.icon}</span>
                  </div>
                  <span className="font-medium text-gray-700">{category.name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${category.color.split(' ')[0]}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-600 w-20 text-right">
                    {formatCurrency(categoryTotal)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Finance;
