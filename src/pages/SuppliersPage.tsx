import React, { useEffect, useState } from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */
import Layout from './_Layout';
import Table from '../components/Table';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import { mockApi } from '../services/mockApi';
import { useToast } from '../components/ToastProvider';

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  const [isNew, setIsNew] = useState(false);
  const toast = useToast();

  useEffect(() => setSuppliers(mockApi.getSuppliers()), []);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const totalPages = Math.max(1, Math.ceil(suppliers.length / pageSize));
  const paginated = suppliers.slice((page - 1) * pageSize, page * pageSize);

  React.useEffect(() => setPage((p) => Math.min(p, totalPages)), [totalPages]);

  const products = mockApi.getProducts();

  const columns = [
    { key: 'name', title: 'Name', render: (s: any) => s.name },
    { key: 'country', title: 'Country', render: (s: any) => s.country || '-' },
    { key: 'avgDelay', title: 'Avg delay', render: (s: any) => `${s.avgDelayDays || 0} days` },
    {
      key: 'products',
      title: 'Products',
      render: (s: any) => products.filter((p) => p.supplier === s.name).length,
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (s: any) => (
        <div className="flex gap-2">
          <button
            className="text-blue-600"
            onClick={() => {
              setSelected(s);
              setIsNew(false);
            }}
          >
            Edit
          </button>
          <button
            className="text-red-600"
            onClick={() => {
              if (confirm('Delete supplier?')) {
                mockApi.upsertSupplier({ ...s, _deleted: true });
                setSuppliers((prev) => prev.filter((x) => x.id !== s.id));
                toast.show('Supplier deleted', 'success');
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
    setSelected({ id: `sup_${Date.now().toString(36)}`, name: '', country: '', avgDelayDays: 0 });
    setIsNew(true);
  };

  const handleSave = (s: any) => {
    mockApi.upsertSupplier(s);
    setSuppliers(mockApi.getSuppliers());
    toast.show(isNew ? 'Supplier created' : 'Supplier updated', 'success');
    setSelected(null);
  };

  return (
    <Layout>
      <div className="p-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Suppliers</h2>
          <div>
            <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={handleCreate}>
              Add supplier
            </button>
          </div>
        </div>

        <Table columns={columns} data={paginated} />
        <Pagination page={page} totalPages={totalPages} onPage={(p: number) => setPage(p)} />

        <Modal
          open={!!selected}
          onClose={() => setSelected(null)}
          title={selected ? (isNew ? 'Add supplier' : `Edit ${selected.name}`) : ''}
        >
          {selected && (
            <div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm">Name</label>
                  <input
                    value={selected.name}
                    onChange={(e) => setSelected({ ...selected, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm">Country</label>
                  <input
                    value={selected.country}
                    onChange={(e) => setSelected({ ...selected, country: e.target.value })}
                    className="w-full px-3 py-2 border rounded mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm">Avg delay days</label>
                  <input
                    type="number"
                    value={selected.avgDelayDays || 0}
                    onChange={(e) =>
                      setSelected({ ...selected, avgDelayDays: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 border rounded mt-1"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end mt-4">
                <button className="px-3 py-2 bg-gray-200 rounded" onClick={() => setSelected(null)}>
                  Cancel
                </button>
                <button
                  className="px-3 py-2 bg-blue-600 text-white rounded"
                  onClick={() => handleSave(selected)}
                >
                  Save
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  );
}
