import React, { useEffect, useState } from 'react';
import { getAllTransaction } from '../../services/transaction';

const TransactionsPage = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    const res = await getAllTransaction();
    setTransactions(res.data.transactions || []);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Transactions</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">Products</th>
              <th className="p-3">Total</th>
              <th className="p-3">Datetime</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, i) => (
              <tr key={t.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{t.franchisee?.outletName}</td>
                <td className="p-3">{t.chainTxId ? t.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{t.consumer?.name}</td>
                <td className="p-3">
                  {t.orders?.map((item) => `${item.product.name} x${item.qty}`).join(', ') || '-'}
                </td>
                <td className="p-3">Rp{t.total}</td>
                <td className="p-3">
                  {new Date(t.createdAt).toLocaleString('en-US', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                    timeZone: 'Asia/Jakarta'
                  }).replace(',', '')}
                </td>
                <td className="p-3">{t.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsPage;
