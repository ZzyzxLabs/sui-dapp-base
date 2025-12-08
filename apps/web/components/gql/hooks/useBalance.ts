import { useQuery } from '@tanstack/react-query';
import { graphqlClient } from '../../../lib/graphql-client';
import { GetBalanceDocument } from '../graphql';
import type { GetBalanceQuery, GetBalanceQueryVariables } from '../graphql';

export function useBalance(address: string, coinType: string = '0x2::sui::SUI') {
  return useQuery<GetBalanceQuery>({
    queryKey: ['balance', address, coinType],
    queryFn: async () => {
      return graphqlClient.request(GetBalanceDocument, {
        address,
        coinType,
      } as GetBalanceQueryVariables);
    },
    enabled: !!address,
    refetchInterval: 10000, // Refetch every 10 seconds
  });
}

// Hook with custom refetch interval
export function useBalanceWithInterval(
  address: string,
  coinType: string = '0x2::sui::SUI',
  intervalMs: number = 10000
) {
  return useQuery<GetBalanceQuery>({
    queryKey: ['balance', address, coinType],
    queryFn: async () => {
      return graphqlClient.request(GetBalanceDocument, {
        address,
        coinType,
      } as GetBalanceQueryVariables);
    },
    enabled: !!address,
    refetchInterval: intervalMs,
  });
}
