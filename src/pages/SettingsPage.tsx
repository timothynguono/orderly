import React from 'react';
import Layout from './_Layout';
import { mockApi } from '../services/mockApi';

export default function SettingsPage() {
  const handleReset = () => {
    if (!confirm('Reset demo data to initial seeds? This will overwrite local changes.')) return;
    mockApi.reset();
    location.reload();
  };

  return (
    <Layout>
      <div className="p-1">
        <h2 className="text-xl font-semibold mb-4">Settings</h2>
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
          <h3 className="text-sm font-medium mb-2">Demo data</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            Reset all demo data back to the initial seed state stored in the repository.
          </p>
          <button onClick={handleReset} className="px-4 py-2 bg-red-600 text-white rounded">
            Reset demo data
          </button>
        </div>
      </div>
    </Layout>
  );
}
