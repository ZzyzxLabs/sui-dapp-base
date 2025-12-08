# GraphQL Queries Usage Guide

This directory contains GraphQL queries for interacting with the Sui blockchain and utilities to use them in your app.

## Setup

The GraphQL client is configured in `lib/graphql-client.ts` and connects to Sui's GraphQL endpoint.

## Two Ways to Use Queries

### 1. **React Hooks** (Recommended for Components)

Use hooks for automatic caching, refetching, and state management via React Query.

#### Example: Balance Hook

```tsx
import { useBalance } from '@/components/gql/hooks/useBalance';
import { useCurrentAccount } from '@mysten/dapp-kit';

function MyComponent() {
  const account = useCurrentAccount();
  
  // Automatically refetches every 10 seconds
  const { data, isLoading, error } = useBalance(
    account?.address || '',
    '0x2::sui::SUI'
  );

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  const balance = data?.address?.balance?.totalBalance;
  const decimals = data?.coinMetadata?.decimals || 9;
  
  return <div>Balance: {Number(balance) / 10**decimals}</div>;
}
```

#### Example: Object Hook with Custom Interval

```tsx
import { useObjectWithInterval } from '@/components/gql/hooks/useObject';

function ObjectViewer({ objectId }: { objectId: string }) {
  // Refetch every 5 seconds
  const { data, isLoading } = useObjectWithInterval(objectId, 5000);
  
  return (
    <pre>{JSON.stringify(data?.object?.asMoveObject?.contents?.json, null, 2)}</pre>
  );
}
```

#### Available Hooks

- `useBalance(address, coinType)` - Get balance with 10s refetch
- `useBalanceWithInterval(address, coinType, intervalMs)` - Custom interval
- `useObject(address)` - Get object data
- `useObjectWithInterval(address, intervalMs)` - Object with custom interval
- `useObjectsByType(objectType, first, after)` - Query objects by type

### 2. **Direct Functions** (For Server Actions, API Routes, or Manual Calls)

Use functions when you need to call GraphQL queries programmatically.

#### Example: Server Action

```tsx
'use server';

import { fetchBalance, fetchObject } from '@/lib/graphql-functions';

export async function getAddressBalance(address: string) {
  try {
    const data = await fetchBalance(address, '0x2::sui::SUI');
    return {
      balance: data.address?.balance?.totalBalance,
      decimals: data.coinMetadata?.decimals,
    };
  } catch (error) {
    console.error('Failed to fetch balance:', error);
    throw error;
  }
}
```

#### Example: API Route

```tsx
// app/api/object/[id]/route.ts
import { fetchObject } from '@/lib/graphql-functions';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const data = await fetchObject(params.id);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch object' }, { status: 500 });
  }
}
```

#### Example: Button Click Handler

```tsx
'use client';

import { fetchBalance } from '@/lib/graphql-functions';
import { useState } from 'react';

function ManualFetch() {
  const [result, setResult] = useState(null);

  const handleClick = async () => {
    const data = await fetchBalance('0x123...', '0x2::sui::SUI');
    setResult(data);
  };

  return <button onClick={handleClick}>Fetch Balance</button>;
}
```

#### Available Functions

- `fetchBalance(address, coinType)` - Returns Promise<GetBalanceQuery>
- `fetchObject(address)` - Returns Promise<GetObjectQuery>
- `fetchObjectsByType(objectType, first, after)` - Returns Promise<GetObjectsByTypeQuery>

## Query Files

- `querys/getBalance.gql` - Get address balance and coin metadata
- `querys/getObject.gql` - Get object data with JSON contents
- `querys/getObjectsByType.gql` - Query objects filtered by type

## Regenerating Types

After modifying `.gql` files, run:

```bash
pnpm run codegen
```

This generates TypeScript types in the `gql/` directory.

## Complete Examples

See the `components/examples/` directory for full working examples:

- `BalanceExample.tsx` - Hook usage with wallet integration
- `ObjectExample.tsx` - Object viewer with search
- `FunctionExample.tsx` - Direct function calls

## Network Configuration

Change the network in `lib/graphql-client.ts`:

```ts
const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINTS.mainnet); // or testnet, devnet
```

## Type Safety

All queries are fully typed. Your IDE will autocomplete available fields:

```tsx
const { data } = useBalance(address, coinType);

// TypeScript knows these types!
data?.address?.balance?.totalBalance  // bigint
data?.coinMetadata?.decimals          // number
data?.coinMetadata?.symbol            // string
```
