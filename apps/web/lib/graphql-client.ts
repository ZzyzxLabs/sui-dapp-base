import { GraphQLClient } from 'graphql-request';

// Sui GraphQL endpoint - adjust based on your network
const GRAPHQL_ENDPOINTS = {
  mainnet: 'https://sui-mainnet.mystenlabs.com/graphql',
  testnet: 'https://sui-testnet.mystenlabs.com/graphql',
  devnet: 'https://sui-devnet.mystenlabs.com/graphql',
} as const;

export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINTS.testnet, {
  headers: {},
});

export function getGraphQLClient(network: keyof typeof GRAPHQL_ENDPOINTS = 'testnet') {
  return new GraphQLClient(GRAPHQL_ENDPOINTS[network], {
    headers: {},
  });
}
