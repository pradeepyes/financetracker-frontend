export function exportTransactionsToCsv(transactions, month) {
  if (transactions.length === 0) {
    alert('No transactions to export for this month.');
    return;
  }

  const headers = ['Date', 'Type', 'Category', 'Amount', 'Description'];
  const rows = transactions.map((t) => [
    t.date,
    t.type,
    t.category,
    t.amount,
    (t.description || '').replace(/,/g, ';'), // avoid breaking CSV columns if description has commas
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `expense-report-${month}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}