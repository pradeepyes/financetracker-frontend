import { useState } from 'react';

function BudgetForm({ onSubmit, currentMonth }) {
  const [category, setCategory] = useState('');
  const [limitAmount, setLimitAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalizedCategory = category.trim().charAt(0).toUpperCase() + category.trim().slice(1).toLowerCase();
    onSubmit({ category: normalizedCategory, limitAmount: parseFloat(limitAmount), month: currentMonth });
    setCategory('');
    setLimitAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-5">
      <input
        type="text"
        placeholder="Category (e.g. Food)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
        className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
      <input
        type="number"
        step="0.01"
        placeholder="Monthly limit"
        value={limitAmount}
        onChange={(e) => setLimitAmount(e.target.value)}
        required
        className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
      <button
        type="submit"
        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition-colors whitespace-nowrap"
      >
        Set Budget
      </button>
    </form>
  );
}

export default BudgetForm;