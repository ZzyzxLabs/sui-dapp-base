"use client";

import { useState, useEffect } from "react";
import { graphql } from "@/src/graphql";
import { gqlQuery } from "./apollo";
import { useCurrentAccount } from "@mysten/dapp-kit";
import { BalanceList } from "../BalanceDisplay";

// Define the query using the generated graphql function for type safety
const GET_BALANCE = graphql(`
query GetBalance($address: SuiAddress!) {
  address(address: $address) {
    balances {
      nodes {
        coinType {
          repr
        }
        totalBalance
      }
    }
  }
}
`);

export function QueryBalance() {
  const account = useCurrentAccount();
  const [balances, setBalances] = useState<{ coinType: string; totalBalance: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBalance() {
      if (!account?.address) {
        setBalances([]);
        return;
      }
      
      setLoading(true);
      setError(null);
      
      try {
        // Use the gqlQuery helper to execute the query
        // The result is fully typed based on the query definition
        const result = await gqlQuery(GET_BALANCE, {
          address: account.address,
        });
        
        if (result.data?.address?.balances?.nodes) {
          setBalances(result.data.address.balances.nodes.map((node) => ({
            coinType: node.coinType?.repr ?? "Unknown",
            totalBalance: node.totalBalance ?? "0"
          })));
        } else {
            setBalances([]);
        }
      } catch (e) {
        console.error(e);
        setError("Failed to fetch balance");
      } finally {
        setLoading(false);
      }
    }

    fetchBalance();
  }, [account]);

  if (!account) return <div>Please connect your wallet to view balance</div>;
  if (loading) return <div>Loading balance...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <div className="p-4 border rounded shadow bg-white dark:bg-gray-800">
      <h2 className="text-xl font-bold mb-2">SUI Balance (Testnet)</h2>
      <div className="flex flex-col gap-2">
        <p className="text-sm text-gray-500">Address: {account.address}</p>
        <BalanceList balances={balances} />
      </div>
    </div>
  );
}
