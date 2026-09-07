interface ImportMetaEnv {
  /**
   * Cloudflare Web Analytics beacon token. Optional: absent means the build
   * ships no beacon. See `src/lib/analytics.ts`.
   */
  readonly PUBLIC_CF_BEACON_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
