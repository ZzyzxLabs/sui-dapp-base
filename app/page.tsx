"use client";

import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import Image from "next/image";

export default function Home() {
  const account = useCurrentAccount();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <ConnectButton />
      {account ? (
        <div className="flex flex-col items-center gap-2">
          <p>Connected</p>
          <p>Address: {account.address}</p>
        </div>
      ) : (
        <p>Not Connected</p>
      )}
    </div>
  );
}
