/**
 * Cloudflare Web Analytics beacon token, resolved at build time.
 *
 * The token is public by design — it ends up in the served HTML — so it rides
 * in a `PUBLIC_` var rather than a Pages secret. Development builds never emit
 * the beacon; a production build without the var emits nothing and says so,
 * which keeps a missing token from being silently mistaken for working
 * analytics. A token that is present but malformed is a build failure, since
 * shipping a wrong one collects nothing and looks fine.
 */

/** Cloudflare issues these as 32 lowercase hex characters. */
const TOKEN_SHAPE = /^[0-9a-f]{32}$/;

function resolve(): string | null {
  const raw: string | undefined = import.meta.env.PUBLIC_CF_BEACON_TOKEN;
  const token = typeof raw === 'string' ? raw.trim() : '';

  if (token === '') {
    if (import.meta.env.PROD) {
      console.warn(
        '[analytics] PUBLIC_CF_BEACON_TOKEN is not set — building without the ' +
          'Cloudflare Web Analytics beacon. Create a site under Analytics & Logs > ' +
          'Web Analytics in the Cloudflare dashboard and set the var to its token.',
      );
    }
    return null;
  }

  if (!TOKEN_SHAPE.test(token)) {
    throw new Error(
      `[analytics] PUBLIC_CF_BEACON_TOKEN is set but is not a 32-character hex ` +
        `token (got ${String(token.length)} characters). Copy it from Analytics & Logs > ` +
        `Web Analytics in the Cloudflare dashboard.`,
    );
  }

  return token;
}

/** The token to embed, or `null` when the beacon should be left out. */
export const BEACON_TOKEN: string | null = import.meta.env.PROD ? resolve() : null;
