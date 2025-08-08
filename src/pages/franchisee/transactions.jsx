import React, { useEffect, useState } from 'react';
import { getAllTransaction, createTransaction, cancelTransaction, finishTransaction } from '../../services/transaction';
import { useAlert } from '../../contexts/AlertContext';


const TransactionsPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [consumers, setConsumers] = useState([]);
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [consumerId, setConsumerId] = useState('');
  const [cart, setCart] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedQty, setSelectedQty] = useState(1);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    const res = await getAllTransaction();
    setTransactions(res.data.transactions || []);
    setConsumers(res.data.consumers || []);
    setProducts(res.data.products || []);
  };

  const { showAlert } = useAlert();

  const handleCancel = async (id) => {
    try {
      await cancelTransaction(id);
      showAlert('Transaction canceled successfully', 'success');
      loadTransactions();
    } catch (err) {
      showAlert('Failed to cancel transaction', 'error');
    }
  };

  const handleComplete = async (id) => {
    try {
      await finishTransaction(id);
      showAlert('Transaction completed successfully', 'success');
      loadTransactions();
    } catch (err) {
      showAlert('Failed to complete transaction', 'error');
    }
  };


  const handleAddToCart = () => {
    if (!selectedProductId || selectedQty < 1) return;

    const product = products.find(p => p.id == selectedProductId);
    const existing = cart.find(item => item.productId == selectedProductId);

    if (existing) {
      setCart(cart.map(item =>
        item.productId == selectedProductId
          ? { ...item, qty: item.qty + parseInt(selectedQty) }
          : item
      ));
    } else {
      setCart([...cart, {
        productId: product.id,
        name: product.name,
        price: product.price,
        qty: parseInt(selectedQty)
      }]);
    }

    setSelectedProductId('');
    setSelectedQty(1);
  };

  const handleRemoveItem = (productId) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTransaction({ consumerId, items: cart });
    setConsumerId('');
    setCart([]);
    setShowForm(false);
    loadTransactions();
    showAlert('Transaction created successfully', 'success');
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Transactions</h1>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Transaction
        </button>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border p-4 rounded-lg shadow-sm space-y-4 max-w-2xl">
          <div>
            <label className="block text-sm font-medium mb-1">Consumer</label>
            <select
              className="border rounded-md p-2 w-full"
              value={consumerId}
              onChange={(e) => setConsumerId(e.target.value)}
              required
            >
              <option value="">-- Select Consumer --</option>
              {consumers.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm mb-1">Product</label>
              <select
                className="border rounded-md p-2 w-full"
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
              >
                <option value="">-- Select Product --</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} - Rp{p.price}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Qty</label>
              <input
                type="number"
                className="border rounded-md p-2 w-full"
                value={selectedQty}
                min={1}
                onChange={(e) => setSelectedQty(e.target.value)}
              />
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Add to Cart
            </button>
          </div>

          <div>
            <h2 className="text-lg font-medium mt-4 mb-2">Order Summary</h2>
            {cart.length === 0 ? (
              <p className="text-sm text-gray-500">No products added.</p>
            ) : (
              <table className="w-full text-sm border bg-gray-50">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="p-2 text-left">Product</th>
                    <th className="p-2">Qty</th>
                    <th className="p-2">Price</th>
                    <th className="p-2">Subtotal</th>
                    <th className="p-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.productId}>
                      <td className="p-2">{item.name}</td>
                      <td className="p-2 text-center">{item.qty}</td>
                      <td className="p-2 text-center">Rp{item.price}</td>
                      <td className="p-2 text-center">Rp{item.price * item.qty}</td>
                      <td className="p-2 text-center">
                        <button
                          onClick={() => handleRemoveItem(item.productId)}
                          className="text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <div className="mt-2 font-semibold text-right">Total: Rp{total}</div>
          </div>

          <div className="flex gap-3 mt-4">
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Save Transaction
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setCart([]);
              }}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">Products</th>
              <th className="p-3">Total</th>
              <th className="p-3">Datetime</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, i) => (
              <tr key={t.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{t.chainTxId ? t.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{t.consumer?.name || t.consumerId}</td>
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
                <td className="p-3 space-x-2">
                  {t.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleCancel(t.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleComplete(t.id)}
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                      >
                        Complete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsPage;
