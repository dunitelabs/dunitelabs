import { site } from "../site";

/**
 * The address printed on every public legal page.
 *
 * One constant, because Play and both policies have to agree — a user who cannot reach
 * support is a `Data safety` failure. It resolves to the single privacy address in
 * `src/site.ts`, so every legal page and the Organization schema stay in step.
 */
export const contactEmail = site.privacyEmail;

export type LegalSection = {
  heading: string;
  /** Trusted, in-repo HTML: paragraphs, lists and tables only. */
  html: string;
  contact?: boolean;
};
