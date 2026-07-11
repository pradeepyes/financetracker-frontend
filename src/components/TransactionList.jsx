function TransactionList({ transactions, onEdit, onDelete }) {
  if (transactions.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">No transactions yet. Add one above to get started.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 text-left">
            <th className="p-3 text-sm font-semibold text-gray-600 dark:text-gray-300">Date</th>
            <th className="p-3 text-sm font-semibold text-gray-600 dark:text-gray-300">Type</th>
            <th className="p-3 text-sm font-semibold text-gray-600 dark:text-gray-300">Category</th>
            <th className="p-3 text-sm font-semibold text-gray-600 dark:text-gray-300">Amount</th>
            <th className="p-3 text-sm font-semibold text-gray-600 dark:text-gray-300">Description</th>
            <th className="p-3 text-sm font-semibold text-gray-600 dark:text-gray-300">Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr
              key={t.id}
              className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <td className="p-3 text-gray-700 dark:text-gray-300">{t.date}</td>
              <td className={`p-3 font-medium ${t.type === 'INCOME' ? 'text-emerald-500' : 'text-rose-500'}`}>
                {t.type}
              </td>
              <td className="p-3 text-gray-700 dark:text-gray-300">{t.category}</td>
              <td className="p-3 text-gray-900 dark:text-white font-medium">₹{t.amount}</td>
              <td className="p-3 text-gray-500 dark:text-gray-400">{t.description}</td>
              <td className="p-3">
                <button
                  onClick={() => onEdit(t)}
                  className="mr-2 text-xs px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(t.id)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;