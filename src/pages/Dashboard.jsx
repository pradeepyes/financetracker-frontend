import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, TrendingDown, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { getTransactions, createTransaction, updateTransaction, deleteTransaction } from '../api/transactions';
import { getBudgets, createBudget, deleteBudget } from '../api/budgets';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import Charts from '../components/Charts';
import BudgetForm from '../components/BudgetForm';
import BudgetList from '../components/BudgetList';
import SummaryCard from '../components/SummaryCard';
import ThemeToggle from '../components/ThemeToggle';

function Dashboard() {
  const { user, logout } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(true);

  const [budgets, setBudgets] = useState([]);
  const currentMonth = new Date().toISOString().substring(0, 7); // "2026-07"

  const loadTransactions = async () => {
    try {
      const response = await getTransactions();
      setTransactions(response.data);
    } catch (err) {
      console.error('Failed to load transactions', err);
    } finally {
      setLoading(false);
    }
  };

  const loadBudgets = async () => {
    try {
      const response = await getBudgets(currentMonth);
      setBudgets(response.data);
    } catch (err) {
      console.error('Failed to load budgets', err);
    }
  };

  useEffect(() => {
    loadTransactions();
    loadBudgets();
  }, []);

  const handleAddOrUpdate = async (data) => {
    try {
      if (editingTransaction) {
        await updateTransaction(editingTransaction.id, data);
        setEditingTransaction(null);
      } else {
        await createTransaction(data);
      }
      loadTransactions();
      loadBudgets();
    } catch (err) {
      console.error('Failed to save transaction', err);
      alert('Failed to save transaction');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await deleteTransaction(id);
      loadTransactions();
      loadBudgets();
    } catch (err) {
      console.error('Failed to delete transaction', err);
    }
  };

  const handleAddBudget = async (data) => {
    try {
      await createBudget(data);
      loadBudgets();
    } catch (err) {
      alert(err.response?.data || 'Failed to create budget');
    }
  };

  const handleDeleteBudget = async (id) => {
    if (!window.confirm('Delete this budget?')) return;
    await deleteBudget(id);
    loadBudgets();
  };

  const totalIncome = transactions
    .filter((t) => t.type === 'INCOME')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Welcome back</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{user?.username}</h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { logout(); toast.success('Logged out successfully'); }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <LogOut size={16} />
              Logout
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <SummaryCard
            title="Total Income"
            amount={totalIncome}
            icon={TrendingUp}
            gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
            textColor="text-white"
          />
          <SummaryCard
            title="Total Expenses"
            amount={totalExpense}
            icon={TrendingDown}
            gradient="bg-gradient-to-br from-rose-500 to-rose-600"
            textColor="text-white"
          />
          <SummaryCard
            title="Balance"
            amount={totalIncome - totalExpense}
            icon={Wallet}
            gradient="bg-gradient-to-br from-blue-500 to-indigo-600"
            textColor="text-white"
          />
        </div>

        <Charts transactions={transactions} />

        <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
          Monthly Budgets ({currentMonth})
        </h2>
        <BudgetForm onSubmit={handleAddBudget} currentMonth={currentMonth} />
        <BudgetList budgets={budgets} onDelete={handleDeleteBudget} />

        <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
          Transactions
        </h2>

        <TransactionForm
          onSubmit={handleAddOrUpdate}
          initialData={editingTransaction}
          key={editingTransaction?.id || 'new'}
        />

        {editingTransaction && (
          <button
            onClick={() => setEditingTransaction(null)}
            className="mb-4 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel Edit
          </button>
        )}

        {loading ? (
          <p className="text-gray-500 dark:text-gray-400">Loading transactions...</p>
        ) : (
          <TransactionList
            transactions={transactions}
            onEdit={setEditingTransaction}
            onDelete={handleDelete}
          />
        )}

      </div>
    </div>
  );
}

export default Dashboard;