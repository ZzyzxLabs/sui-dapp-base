"use client";

// import { QueryBalance } from "@/components/queryExamples/queryBalance";
import { QueryBalance } from "@/components/gqlExamples/queryBalance";
import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import Image from "next/image";

export default function Home() {
  const account = useCurrentAccount();

  return (
    <div className="flex max-h-screen flex-col items-center justify-center gap-4">
      <ConnectButton />
      {account ? (
        <div className="flex flex-col items-center gap-2">
          <p>Connected</p>
          <p>Address: {account.address}</p>
        </div>
      ) : (
        <p>Not Connected</p>
      )}
      <div className="mt-8 max-h-2/3 overflow-y-auto w-full px-4">
        <QueryBalance />
      </div>
    </div>
  );
}
