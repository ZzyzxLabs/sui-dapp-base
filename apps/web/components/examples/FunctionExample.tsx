'use client';

import { useState } from 'react';
import { fetchBalance, fetchObject } from '../../lib/graphql-functions';

export function FunctionExample() {
  const [address, setAddress] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleFetchBalance = async () => {
    if (!address) return;
    
    setLoading(true);
    try {
      const data = await fetchBalance(address, '0x2::sui::SUI');
      setResult(data);
    } catch (error) {
      console.error('Error fetching balance:', error);
      setResult({ error: String(error) });
    } finally {
      setLoading(false);
    }
  };

  const handleFetchObject = async () => {
    if (!address) return;
    
    setLoading(true);
    try {
      const data = await fetchObject(address);
      setResult(data);
    } catch (error) {
      console.error('Error fetching object:', error);
      setResult({ error: String(error) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Direct Function Calls</h2>
      
      <div className="mb-4">
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter address or object ID"
          className="w-full px-3 py-2 border rounded"
        />
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={handleFetchBalance}
          disabled={loading || !address}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-300"
        >
          Fetch Balance
        </button>
        <button
          onClick={handleFetchObject}
          disabled={loading || !address}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:bg-gray-300"
        >
          Fetch Object
        </button>
      </div>

      {loading && <div>Loading...</div>}

      {result && (
        <div className="bg-gray-100 p-4 rounded">
          <pre className="overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
