import { ApolloClient, InMemoryCache, HttpLink, gql, DocumentNode, OperationVariables, ApolloQueryResult, FetchResult } from '@apollo/client';
import type { TypedDocumentNode, DocumentTypeDecoration } from '@graphql-typed-document-node/core';

// Create the HTTP link
const httpLink = new HttpLink({
  uri: "https://graphql.testnet.sui.io/graphql",
});

// Create the Apollo Client instance
export const gqlClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
    query: {
      fetchPolicy: 'network-only',
      errorPolicy: 'all',
    },
    mutate: {
      errorPolicy: 'all',
    },
  },
});

/**
 * Execute a GraphQL query
 * @param query - GraphQL query string or DocumentNode
 * @param variables - Optional variables for the query
 * @returns Promise with the query result
 */
export async function gqlQuery<TData, TVariables extends OperationVariables>(
  query: TypedDocumentNode<TData, TVariables> | DocumentTypeDecoration<TData, TVariables>,
  variables?: TVariables
): Promise<ApolloQueryResult<TData>>;

export async function gqlQuery<TData = any, TVariables extends OperationVariables = OperationVariables>(
  query: string | DocumentNode,
  variables?: TVariables
): Promise<ApolloQueryResult<TData>>;

export async function gqlQuery<TData = any, TVariables extends OperationVariables = OperationVariables>(
  query: string | DocumentNode | TypedDocumentNode<TData, TVariables> | DocumentTypeDecoration<TData, TVariables>,
  variables?: TVariables
) {
  let queryDoc: DocumentNode;
  
  if (typeof query === 'string') {
    queryDoc = gql(query);
  } else if ('kind' in query) {
    // It's a DocumentNode (AST)
    queryDoc = query as DocumentNode;
  } else {
    // It's likely a TypedDocumentString (String wrapper)
    queryDoc = gql(query.toString());
  }
  
  return gqlClient.query<TData, TVariables>({
    query: queryDoc,
    variables: variables as TVariables,
  });
}

/**
 * Execute a GraphQL mutation
 * @param mutation - GraphQL mutation string or DocumentNode
 * @param variables - Optional variables for the mutation
 * @returns Promise with the mutation result
 */
export async function gqlMutate<TData, TVariables extends OperationVariables>(
  mutation: TypedDocumentNode<TData, TVariables> | DocumentTypeDecoration<TData, TVariables>,
  variables?: TVariables
): Promise<FetchResult<TData>>;

export async function gqlMutate<TData = any, TVariables extends OperationVariables = OperationVariables>(
  mutation: string | DocumentNode,
  variables?: TVariables
): Promise<FetchResult<TData>>;

export async function gqlMutate<TData = any, TVariables extends OperationVariables = OperationVariables>(
  mutation: string | DocumentNode | TypedDocumentNode<TData, TVariables> | DocumentTypeDecoration<TData, TVariables>,
  variables?: TVariables
) {
  let mutationDoc: DocumentNode;

  if (typeof mutation === 'string') {
    mutationDoc = gql(mutation);
  } else if ('kind' in mutation) {
    mutationDoc = mutation as DocumentNode;
  } else {
    mutationDoc = gql(mutation.toString());
  }
  
  return gqlClient.mutate<TData, TVariables>({
    mutation: mutationDoc,
    variables: variables as TVariables,
  });
}

export default gqlClient;
