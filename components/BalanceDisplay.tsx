"use client";

import { useSuiClientQuery } from "@mysten/dapp-kit";

export function CoinBalanceItem({ coinType, totalBalance }: { coinType: string; totalBalance: string }) {
    const { data: metadata } = useSuiClientQuery("getCoinMetadata", {
        coinType,
    });

    const abbreviateAddress = (address: string) => {
        if (address.length <= 20) return address;
        const parts = address.split("::");
        if (parts.length >= 2) {
            const addr = parts[0];
            const rest = parts.slice(1).join("::");
            if (addr.length > 20) {
                return `${addr.slice(0, 6)}...${addr.slice(-4)}::${rest}`;
            }
        }
        return address;
    };

    const formatBalance = (balance: string, decimals: number) => {
        const num = Number(balance) / Math.pow(10, decimals);
        return num.toLocaleString(undefined, { maximumFractionDigits: 6 });
    };

    const formattedBalance = metadata 
        ? formatBalance(totalBalance, metadata.decimals)
        : totalBalance;

    return (
        <li className="flex items-center gap-3 p-2 border rounded">
            {metadata?.iconUrl && (
                <img 
                    src={metadata.iconUrl} 
                    alt={metadata.symbol} 
                    className="w-8 h-8 rounded-full"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
            )}
            <div className="flex-1">
                <div className="font-mono text-sm text-gray-600">
                    {abbreviateAddress(coinType)}
                </div>
                <div className="flex items-center gap-2">
                    <span className="font-semibold">
                        {formattedBalance}
                    </span>
                    {metadata && (
                        <span className="text-sm text-gray-500">
                            {metadata.symbol}
                        </span>
                    )}
                </div>
                {metadata && (
                    <div className="text-xs text-gray-400">
                        Decimals: {metadata.decimals}
                    </div>
                )}
            </div>
        </li>
    );
}

export function BalanceList({ balances }: { balances: { coinType: string; totalBalance: string }[] }) {
    if (!balances || balances.length === 0) {
        return <div className="text-gray-500">No balances found</div>;
    }

    return (
        <ul className="space-y-2">
            {balances.map((balance) => (
                <CoinBalanceItem 
                    key={balance.coinType} 
                    coinType={balance.coinType}
                    totalBalance={balance.totalBalance}
                />
            ))}
        </ul>
    );
}
