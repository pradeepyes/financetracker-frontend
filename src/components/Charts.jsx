import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28BFE', '#FF6699', '#33CC99', '#FF4444'];

function Charts({ transactions }) {
  // Group expenses by category for the pie chart
  const expensesByCategory = {};
  transactions
    .filter((t) => t.type === 'EXPENSE')
    .forEach((t) => {
      expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + Number(t.amount);
    });

  const pieData = Object.entries(expensesByCategory).map(([category, amount]) => ({
    name: category,
    value: amount,
  }));

  // Group by month for the bar chart (income vs expense)
  const monthlyData = {};
  transactions.forEach((t) => {
    const month = t.date.substring(0, 7); // "2026-07"
    if (!monthlyData[month]) {
      monthlyData[month] = { month, income: 0, expense: 0 };
    }
    if (t.type === 'INCOME') {
      monthlyData[month].income += Number(t.amount);
    } else {
      monthlyData[month].expense += Number(t.amount);
    }
  });

  const barData = Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));

  if (transactions.length === 0) {
    return null;
  }

  return (
    <div style={{ display: 'flex', gap: '30px', marginBottom: '30px', flexWrap: 'wrap' }}>
      <div style={{ flex: 1, minWidth: '300px' }}>
        <h3 className="text-gray-900 dark:text-white font-semibold mb-2">Expenses by Category</h3>
        {pieData.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No expenses yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={(entry) => `${entry.name}: ₹${entry.value.toFixed(0)}`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div style={{ flex: 1, minWidth: '300px' }}>
        <h3 className="text-gray-900 dark:text-white font-semibold mb-2">Income vs Expense by Month</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#00C49F" name="Income" />
            <Bar dataKey="expense" fill="#FF6666" name="Expense" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Charts;