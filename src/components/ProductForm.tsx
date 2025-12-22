import React, { useState } from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */

export default function ProductForm({
  product,
  onSave,
  onCancel,
}: {
  product?: any;
  onSave: (p: any) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(product?.name || '');
  const [category, setCategory] = useState(product?.category || '');
  const [price, setPrice] = useState(product?.price ?? 0);
  const [stock, setStock] = useState(product?.stock ?? 0);
  const [status, setStatus] = useState(product?.status || 'active');
  const [supplier, setSupplier] = useState(product?.supplier || '');

  const handleSave = () => {
    if (!name.trim()) return alert('Name is required');
    const p = {
      ...(product || {}),
      name: name.trim(),
      category: category.trim(),
      price: Number(price),
      stock: Number(stock),
      status,
      supplier: supplier.trim(),
    };
    onSave(p);
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded mt-1"
          />
        </div>
        <div>
          <label className="text-sm">Category</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border rounded mt-1"
          />
        </div>
        <div>
          <label className="text-sm">Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded mt-1"
          />
        </div>
        <div>
          <label className="text-sm">Stock</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded mt-1"
          />
        </div>
        <div>
          <label className="text-sm">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-3 py-2 border rounded mt-1"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div>
          <label className="text-sm">Supplier</label>
          <input
            value={supplier}
            onChange={(e) => setSupplier(e.target.value)}
            className="w-full px-3 py-2 border rounded mt-1"
          />
        </div>
      </div>

      <div className="flex gap-2 justify-end mt-4">
        <button className="px-3 py-2 bg-gray-200 rounded" onClick={onCancel}>
          Cancel
        </button>
        <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={handleSave}>
          Save
        </button>
      </div>
    </div>
  );
}
