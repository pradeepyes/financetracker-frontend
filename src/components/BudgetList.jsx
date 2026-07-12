function BudgetList({ budgets, onDelete }) {
  if (budgets.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400 mb-6">No budgets set for this month yet.</p>;
  }

  return (
    <div className="mb-6">
      {budgets.map((b) => {
        const percentage = Math.min((b.spentAmount / b.limitAmount) * 100, 100);
        const barColor = b.overBudget ? '#ef4444' : percentage > 80 ? '#f59e0b' : '#10b981';

        return (
          <div
            key={b.id}
            className="mb-3 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 mb-2">
              <strong className="text-gray-900 dark:text-white">{b.category}</strong>
              <span className={`text-sm ${b.overBudget ? 'text-rose-500 font-medium' : 'text-gray-600 dark:text-gray-300'}`}>
                ₹{b.spentAmount.toFixed(2)} / ₹{b.limitAmount.toFixed(2)}
                {b.overBudget && ' ⚠️ Over Budget!'}
              </span>
            </div>
            <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
              <div
                style={{ width: `${percentage}%`, background: barColor }}
                className="h-full rounded-full transition-all duration-300"
              />
            </div>
            <button
              onClick={() => onDelete(b.id)}
              className="mt-2 text-xs px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Delete Budget
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default BudgetList;