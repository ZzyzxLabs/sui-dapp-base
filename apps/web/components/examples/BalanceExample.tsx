'use client';

import { useCurrentAccount } from '@mysten/dapp-kit';
import { useBalance } from '../gql/hooks/useBalance';

export function BalanceExample() {
  const currentAccount = useCurrentAccount();
  
  // Hook that runs every 10 seconds
  const { data, isLoading, error } = useBalance(
    currentAccount?.address || '',
    '0x2::sui::SUI'
  );

  if (!currentAccount) {
    return <div>Please connect your wallet</div>;
  }

  if (isLoading) {
    return <div>Loading balance...</div>;
  }

  if (error) {
    return <div>Error loading balance: {String(error)}</div>;
  }

  const balance = data?.address?.balance?.totalBalance;
  const decimals = data?.coinMetadata?.decimals || 9;
  const symbol = data?.coinMetadata?.symbol || 'SUI';
  const formattedBalance = balance ? Number(balance) / Math.pow(10, decimals) : 0;

  return (
    <div>
      <h2>Balance</h2>
      <p>
        {formattedBalance.toFixed(4)} {symbol}
      </p>
      <p>Coin Object Count: {data?.address?.balance?.coinObjectCount}</p>
    </div>
  );
}
