import { useQuery } from '@tanstack/react-query';
import { graphqlClient } from '../../../lib/graphql-client';
import { GetObjectDocument } from '../graphql';
import type { GetObjectQuery, GetObjectQueryVariables } from '../graphql';

export function useObject(address: string) {
  return useQuery<GetObjectQuery>({
    queryKey: ['object', address],
    queryFn: async () => {
      return graphqlClient.request(GetObjectDocument, {
        address,
      } as GetObjectQueryVariables);
    },
    enabled: !!address,
  });
}

// Hook with periodic refetch
export function useObjectWithInterval(address: string, intervalMs: number = 5000) {
  return useQuery<GetObjectQuery>({
    queryKey: ['object', address],
    queryFn: async () => {
      return graphqlClient.request(GetObjectDocument, {
        address,
      } as GetObjectQueryVariables);
    },
    enabled: !!address,
    refetchInterval: intervalMs,
  });
}
