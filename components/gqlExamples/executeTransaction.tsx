import { gqlMutate } from "./apollo";

export const EXECUTE_TX = `
  mutation ExecuteTransaction(
    $transactionDataBcs: Base64!,
    $signatures: [Base64!]!
  ) {
    executeTransaction(
      transactionDataBcs: $transactionDataBcs,
      signatures: $signatures
    ) {
      effects {
        digest
      }
    }
  }
`;


export async function executeTx_gql(txBcs: string, sig: string, network: string) {
    // Note: network parameter is currently unused as gqlMutate uses the client with configured link
    const { data, errors } = await gqlMutate(EXECUTE_TX, {
        transactionDataBcs: txBcs,
        signatures: [sig],
    });

    if (errors) {
        throw new Error(`GraphQL TX Error: ${JSON.stringify(errors)}`);
    }

    return data;
}