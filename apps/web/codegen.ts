import { resolve } from 'node:path';
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: resolve(__dirname, 'components', 'gql', 'schema.graphql'),
  documents: [resolve(__dirname, 'components', 'gql', '**', '*.gql')],
  generates: {
    "components/gql/": {
      preset: 'client',
      plugins: [
        'typescript',
        'typescript-operations',
        'typed-document-node',
      ],
      config: {
        withMutationFn: true,
        useTypeImports: true,
      },
    },
    "components/gql/hooks/generated.ts": {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-query',
      ],
      config: {
        fetcher: {
          func: '../../../lib/graphql-client#graphqlClient',
          isReactHook: false,
        },
        exposeQueryKeys: true,
        exposeFetcher: true,
        withHooks: true,
      },
    },
  },
};

export default config;