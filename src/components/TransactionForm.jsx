import { useState } from 'react';

function TransactionForm({ onSubmit, initialData = null }) {
  const [type, setType] = useState(initialData?.type || 'EXPENSE');
  const [category, setCategory] = useState(initialData?.category || '');
  const [amount, setAmount] = useState(initialData?.amount || '');
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState(initialData?.description || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalizedCategory = category.trim().charAt(0).toUpperCase() + category.trim().slice(1).toLowerCase();
    onSubmit({ type, category: normalizedCategory, amount: parseFloat(amount), date, description });

    if (!initialData) {
      setCategory('');
      setAmount('');
      setDescription('');
    }
  };

  const inputClass = "w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500";

  return (
    <form onSubmit={handleSubmit} className="mb-5 p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 space-y-3">
      <select value={type} onChange={(e) => setType(e.target.value)} className={inputClass}>
        <option value="EXPENSE">Expense</option>
        <option value="INCOME">Income</option>
      </select>

      <input
        type="text"
        placeholder="Category (e.g. Food, Rent, Salary)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
        className={inputClass}
      />

      <input
        type="number"
        step="0.01"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
        className={inputClass}
      />

      <input
        type="date"
        value={date}
        max={new Date().toISOString().split('T')[0]}
        onChange={(e) => setDate(e.target.value)}
        required
        className={inputClass}
      />

      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={inputClass}
      />

      <button
        type="submit"
        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition-colors"
      >
        {initialData ? 'Update' : 'Add'} Transaction
      </button>
    </form>
  );
}

export default TransactionForm;