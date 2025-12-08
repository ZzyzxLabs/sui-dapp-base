/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "query GetBalance($address: SuiAddress!, $coinType: String!) {\n  address(address: $address) {\n    balance(type: $coinType) {\n      coinType {\n        repr\n      }\n      coinObjectCount\n      totalBalance\n    }\n    coins(first: 1, type: $coinType) {\n      nodes {\n        coinBalance\n      }\n    }\n  }\n  coinMetadata(coinType: $coinType) {\n    decimals\n    name\n    symbol\n    description\n    iconUrl\n  }\n}": typeof types.GetBalanceDocument,
    "query GetFunctions($packageId: SuiAddress!, $moduleName: String!) {\n  package(address: $packageId) {\n    module(name: $moduleName) {\n      functions {\n        nodes {\n          name\n          visibility\n          isEntry\n          typeParameters {\n            constraints\n          }\n          parameters {\n            signature\n            repr\n          }\n          return {\n            signature\n            repr\n          }\n        }\n      }\n    }\n  }\n}": typeof types.GetFunctionsDocument,
    "query GetObject($address: SuiAddress!) {\n  object(address: $address) {\n    address\n    version\n    digest\n    asMoveObject {\n      contents {\n        type {\n          repr\n        }\n        json\n      }\n    }\n  }\n}": typeof types.GetObjectDocument,
    "query GetObjectsByType($objectType: String!, $first: Int, $after: String) {\n  objects(first: $first, after: $after, filter: {type: $objectType}) {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    nodes {\n      address\n      version\n      digest\n      owner {\n        ... on AddressOwner {\n          owner {\n            address\n          }\n        }\n      }\n      asMoveObject {\n        contents {\n          type {\n            repr\n          }\n        }\n      }\n    }\n  }\n}": typeof types.GetObjectsByTypeDocument,
};
const documents: Documents = {
    "query GetBalance($address: SuiAddress!, $coinType: String!) {\n  address(address: $address) {\n    balance(type: $coinType) {\n      coinType {\n        repr\n      }\n      coinObjectCount\n      totalBalance\n    }\n    coins(first: 1, type: $coinType) {\n      nodes {\n        coinBalance\n      }\n    }\n  }\n  coinMetadata(coinType: $coinType) {\n    decimals\n    name\n    symbol\n    description\n    iconUrl\n  }\n}": types.GetBalanceDocument,
    "query GetFunctions($packageId: SuiAddress!, $moduleName: String!) {\n  package(address: $packageId) {\n    module(name: $moduleName) {\n      functions {\n        nodes {\n          name\n          visibility\n          isEntry\n          typeParameters {\n            constraints\n          }\n          parameters {\n            signature\n            repr\n          }\n          return {\n            signature\n            repr\n          }\n        }\n      }\n    }\n  }\n}": types.GetFunctionsDocument,
    "query GetObject($address: SuiAddress!) {\n  object(address: $address) {\n    address\n    version\n    digest\n    asMoveObject {\n      contents {\n        type {\n          repr\n        }\n        json\n      }\n    }\n  }\n}": types.GetObjectDocument,
    "query GetObjectsByType($objectType: String!, $first: Int, $after: String) {\n  objects(first: $first, after: $after, filter: {type: $objectType}) {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    nodes {\n      address\n      version\n      digest\n      owner {\n        ... on AddressOwner {\n          owner {\n            address\n          }\n        }\n      }\n      asMoveObject {\n        contents {\n          type {\n            repr\n          }\n        }\n      }\n    }\n  }\n}": types.GetObjectsByTypeDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetBalance($address: SuiAddress!, $coinType: String!) {\n  address(address: $address) {\n    balance(type: $coinType) {\n      coinType {\n        repr\n      }\n      coinObjectCount\n      totalBalance\n    }\n    coins(first: 1, type: $coinType) {\n      nodes {\n        coinBalance\n      }\n    }\n  }\n  coinMetadata(coinType: $coinType) {\n    decimals\n    name\n    symbol\n    description\n    iconUrl\n  }\n}"): (typeof documents)["query GetBalance($address: SuiAddress!, $coinType: String!) {\n  address(address: $address) {\n    balance(type: $coinType) {\n      coinType {\n        repr\n      }\n      coinObjectCount\n      totalBalance\n    }\n    coins(first: 1, type: $coinType) {\n      nodes {\n        coinBalance\n      }\n    }\n  }\n  coinMetadata(coinType: $coinType) {\n    decimals\n    name\n    symbol\n    description\n    iconUrl\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetFunctions($packageId: SuiAddress!, $moduleName: String!) {\n  package(address: $packageId) {\n    module(name: $moduleName) {\n      functions {\n        nodes {\n          name\n          visibility\n          isEntry\n          typeParameters {\n            constraints\n          }\n          parameters {\n            signature\n            repr\n          }\n          return {\n            signature\n            repr\n          }\n        }\n      }\n    }\n  }\n}"): (typeof documents)["query GetFunctions($packageId: SuiAddress!, $moduleName: String!) {\n  package(address: $packageId) {\n    module(name: $moduleName) {\n      functions {\n        nodes {\n          name\n          visibility\n          isEntry\n          typeParameters {\n            constraints\n          }\n          parameters {\n            signature\n            repr\n          }\n          return {\n            signature\n            repr\n          }\n        }\n      }\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetObject($address: SuiAddress!) {\n  object(address: $address) {\n    address\n    version\n    digest\n    asMoveObject {\n      contents {\n        type {\n          repr\n        }\n        json\n      }\n    }\n  }\n}"): (typeof documents)["query GetObject($address: SuiAddress!) {\n  object(address: $address) {\n    address\n    version\n    digest\n    asMoveObject {\n      contents {\n        type {\n          repr\n        }\n        json\n      }\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetObjectsByType($objectType: String!, $first: Int, $after: String) {\n  objects(first: $first, after: $after, filter: {type: $objectType}) {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    nodes {\n      address\n      version\n      digest\n      owner {\n        ... on AddressOwner {\n          owner {\n            address\n          }\n        }\n      }\n      asMoveObject {\n        contents {\n          type {\n            repr\n          }\n        }\n      }\n    }\n  }\n}"): (typeof documents)["query GetObjectsByType($objectType: String!, $first: Int, $after: String) {\n  objects(first: $first, after: $after, filter: {type: $objectType}) {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    nodes {\n      address\n      version\n      digest\n      owner {\n        ... on AddressOwner {\n          owner {\n            address\n          }\n        }\n      }\n      asMoveObject {\n        contents {\n          type {\n            repr\n          }\n        }\n      }\n    }\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;