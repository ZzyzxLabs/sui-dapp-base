import { useSuiClientQuery, useCurrentAccount } from "@mysten/dapp-kit";
import { BalanceList } from "../BalanceDisplay";

export function QueryBalance() {
    const account = useCurrentAccount();
    const { data, isLoading, error } = useSuiClientQuery("getAllBalances", {
        owner: account?.address || "",
    },{
        refetchInterval: 10000,
        enabled: !!account,
    });

    if (isLoading) return <p>Loading balance...</p>;
    if (error) return <p>Error loading balance: {error.message}</p>;
    
    return (
        <div>
            <h3>Balances:</h3>
            <BalanceList balances={data || []} />
        </div>
    );
}