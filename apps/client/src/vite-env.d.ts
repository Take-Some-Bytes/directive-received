/** biome-ignore-all lint/correctness/noUnusedVariables: types used for interface merging */
/** See https://vite.dev/guide/env-and-mode#intellisense-for-typescript for details */

interface ViteTypeOptions {
  strictImportMetaEnv: unknown;
}

interface ImportMetaEnv {
  readonly VITE_SERVER_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
