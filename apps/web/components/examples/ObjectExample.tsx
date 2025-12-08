'use client';

import { useObject } from '../gql/hooks/useObject';
import { useState } from 'react';

export function ObjectExample() {
  const [objectAddress, setObjectAddress] = useState('');
  const [searchAddress, setSearchAddress] = useState('');

  const { data, isLoading, error } = useObject(searchAddress);

  const handleSearch = () => {
    setSearchAddress(objectAddress);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Object Viewer</h2>
      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={objectAddress}
          onChange={(e) => setObjectAddress(e.target.value)}
          placeholder="Enter object address"
          className="flex-1 px-3 py-2 border rounded"
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {isLoading && <div>Loading object...</div>}
      
      {error && <div className="text-red-500">Error: {String(error)}</div>}

      {data?.object && (
        <div className="bg-gray-100 p-4 rounded">
          <p><strong>Address:</strong> {data.object.address}</p>
          <p><strong>Version:</strong> {data.object.version}</p>
          <p><strong>Digest:</strong> {data.object.digest}</p>
          
          {data.object.asMoveObject && (
            <>
              <p><strong>Type:</strong> {data.object.asMoveObject.contents?.type.repr}</p>
              <div className="mt-2">
                <strong>JSON Data:</strong>
                <pre className="bg-white p-2 rounded mt-1 overflow-auto">
                  {JSON.stringify(data.object.asMoveObject.contents?.json, null, 2)}
                </pre>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
