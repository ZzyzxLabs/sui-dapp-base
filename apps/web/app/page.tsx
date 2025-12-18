"use client";
import { ConnectButton } from "@mysten/dapp-kit";
import { useCurrentAccount } from "@mysten/dapp-kit";



export default function Home() {
  const account = useCurrentAccount();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <ConnectButton />
      <p className="text-lg font-semibold">Add in more stuff to build a dApp!</p>
      <p className="text-gray-600">
        {account
          ? `Connected: ${account.address}`
          : "Wallet not connected"}
      </p>
    </div>
  );
}