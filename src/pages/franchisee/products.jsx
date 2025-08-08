import React, { useEffect, useState } from 'react';
import {
  getAllProduct,
  createProduct,
  updateProduct,
  softDeleteProduct,
} from '../../services/product';

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: '', price: '', description: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const res = await getAllProduct();
    setProducts(res.data || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editMode) {
      await updateProduct(editId, form);
    } else {
      await createProduct(form);
    }
    setForm({ name: '', price: '', description: '' });
    setEditMode(false);
    setShowForm(false);
    loadProducts();
  };

  const handleEdit = (product) => {
    setForm({ name: product.name, price: product.price, description: product.description || '' });
    setEditId(product.id);
    setEditMode(true);
    setShowForm(true);
  };

  const handleInactivate = async (id) => {
    await softDeleteProduct(id);
    loadProducts();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Products</h1>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Product
        </button>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border p-4 rounded-lg shadow-sm space-y-4 max-w-xl">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              className="border rounded-md p-2 w-full"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <input
              type="number"
              className="border rounded-md p-2 w-full"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              className="border rounded-md p-2 w-full"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            ></textarea>
          </div>

          <div className="flex gap-3 mt-4">
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              {editMode ? 'Update' : 'Save'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditMode(false);
                setForm({ name: '', price: '', description: '' });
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
              <th className="p-3">Name</th>
              <th className="p-3">Price</th>
              <th className="p-3">Description</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{p.name}</td>
                <td className="p-3">Rp{p.price}</td>
                <td className="p-3">{p.description || '-'}</td>
                <td className="p-3 capitalize">{p.status}</td>
                <td className="p-3 space-x-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  {p.status === 'active' && (
                    <button
                      onClick={() => handleInactivate(p.id)}
                      className="text-red-600 hover:underline"
                    >
                      Inactivate
                    </button>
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

export default ProductPage;
