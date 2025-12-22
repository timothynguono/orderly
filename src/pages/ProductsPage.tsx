import React, { useEffect, useMemo, useState } from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */
import Layout from './_Layout';
import Table from '../components/Table';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import ProductForm from '../components/ProductForm';
import { mockApi } from '../services/mockApi';
import { useToast } from '../components/ToastProvider';
import { generateId } from '../utils/id';

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<any | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const toast = useToast();
  const LOW_STOCK_THRESHOLD = 5;

  useEffect(() => setProducts(mockApi.getProducts()), []);

  const filtered = useMemo(() => {
    let p = [...products];
    if (query) {
      const q = query.toLowerCase();
      p = p.filter(
        (x) => x.name.toLowerCase().includes(q) || (x.category || '').toLowerCase().includes(q),
      );
    }
    return p;
  }, [products, query]);

  // pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  // reset page when query changes or products list changes
  React.useEffect(() => setPage(1), [query]);
  React.useEffect(() => setPage((p) => Math.min(p, totalPages)), [totalPages]);

  const columns = [
    { key: 'name', title: 'Name', render: (r: any) => r.name },
    { key: 'category', title: 'Category', render: (r: any) => r.category },
    { key: 'price', title: 'Price', render: (r: any) => `$${r.price.toFixed(2)}` },
    {
      key: 'stock',
      title: 'Stock',
      render: (r: any) => (
        <div className="flex items-center gap-2">
          <span>{r.stock}</span>
          {r.stock <= LOW_STOCK_THRESHOLD && (
            <Badge color={r.stock === 0 ? 'red' : 'yellow'}>Low</Badge>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (r: any) => (
        <Badge color={r.status === 'active' ? 'green' : 'gray'}>{r.status}</Badge>
      ),
    },
    { key: 'supplier', title: 'Supplier', render: (r: any) => r.supplier || '-' },
    {
      key: 'actions',
      title: 'Actions',
      render: (r: any) => (
        <div className="flex gap-2">
          <button
            className="text-blue-600"
            onClick={() => {
              setSelected(r);
              setIsNew(false);
            }}
          >
            Edit
          </button>
          <button
            className="text-red-600"
            onClick={() => {
              if (confirm('Delete product?')) {
                mockApi.deleteProduct(r.id);
                setProducts(mockApi.getProducts());
                toast.show('Product deleted', 'success');
              }
            }}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  const handleCreate = () => {
    setSelected({
      id: '',
      name: '',
      category: '',
      price: 0,
      stock: 0,
      status: 'active',
      supplier: '',
    });
    setIsNew(true);
  };

  const handleSave = (product: any) => {
    if (isNew) {
      const toSave = { ...product, id: generateId('prod') };
      mockApi.upsertProduct(toSave);
      toast.show('Product created', 'success');
    } else {
      mockApi.upsertProduct(product);
      toast.show('Product updated', 'success');
    }
    setProducts(mockApi.getProducts());
    setSelected(null);
  };

  const outOfStock = products.filter((p) => p.stock === 0).length;
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD).length;

  return (
    <Layout>
      <div className="p-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Products</h2>
          <div className="flex items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="px-3 py-2 rounded border"
              placeholder="Search products"
            />
            <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={handleCreate}>
              Add product
            </button>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-600 dark:text-gray-300">
          Low stock: <strong>{lowStock}</strong> • Out of stock: <strong>{outOfStock}</strong>
        </div>

        <Table columns={columns} data={paginated} />
        <Pagination page={page} totalPages={totalPages} onPage={(p: number) => setPage(p)} />

        <Modal
          open={!!selected}
          onClose={() => setSelected(null)}
          title={selected ? (isNew ? 'Add product' : `Edit ${selected.name}`) : ''}
        >
          {selected && (
            <ProductForm
              product={selected}
              onSave={handleSave}
              onCancel={() => setSelected(null)}
            />
          )}
        </Modal>
      </div>
    </Layout>
  );
}
