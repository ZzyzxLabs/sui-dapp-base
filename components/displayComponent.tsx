import React from 'react';

interface DisplayComponentProps {
    data: Record<string, unknown>;
    title?: string;
}

export function DisplayComponent() {
    const data = ""
    return (
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <pre className="bg-white p-3 rounded border border-gray-300 overflow-auto max-h-96 text-sm">
                {JSON.stringify(data, null, 2)}
            </pre>
        </div>
    );
}