import { graphqlClient } from './graphql-client';
import {
  GetBalanceDocument,
  GetObjectDocument,
  GetObjectsByTypeDocument,
} from '../components/gql/graphql';
import type {
  GetBalanceQuery,
  GetBalanceQueryVariables,
  GetObjectQuery,
  GetObjectQueryVariables,
  GetObjectsByTypeQuery,
  GetObjectsByTypeQueryVariables,
} from '../components/gql/graphql';

// Function to fetch balance
export async function fetchBalance(
  address: string,
  coinType: string = '0x2::sui::SUI'
): Promise<GetBalanceQuery> {
  return graphqlClient.request(GetBalanceDocument, {
    address,
    coinType,
  } as GetBalanceQueryVariables);
}

// Function to fetch object
export async function fetchObject(address: string): Promise<GetObjectQuery> {
  return graphqlClient.request(GetObjectDocument, {
    address,
  } as GetObjectQueryVariables);
}

// Function to fetch objects by type
export async function fetchObjectsByType(
  objectType: string,
  first: number = 10,
  after?: string
): Promise<GetObjectsByTypeQuery> {
  return graphqlClient.request(GetObjectsByTypeDocument, {
    objectType,
    first,
    after,
  } as GetObjectsByTypeQueryVariables);
}
