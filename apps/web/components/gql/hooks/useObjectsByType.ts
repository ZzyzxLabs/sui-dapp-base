import { useQuery } from '@tanstack/react-query';
import { graphqlClient } from '../../../lib/graphql-client';
import { GetObjectsByTypeDocument } from '../graphql';
import type { GetObjectsByTypeQuery, GetObjectsByTypeQueryVariables } from '../graphql';

export function useObjectsByType(objectType: string, first: number = 10, after?: string) {
  return useQuery<GetObjectsByTypeQuery>({
    queryKey: ['objectsByType', objectType, first, after],
    queryFn: async () => {
      return graphqlClient.request(GetObjectsByTypeDocument, {
        objectType,
        first,
        after,
      } as GetObjectsByTypeQueryVariables);
    },
    enabled: !!objectType,
  });
}
