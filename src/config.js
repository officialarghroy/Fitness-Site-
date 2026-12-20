/* =========================================================================
   Checkout: Stripe Payment Links (NOT IN USE YET)
   Online checkout is not open, so nothing on the site reads these values yet.
   When Stripe approves the account, paste each program's Payment Link between its quotes.
   A Payment Link looks like https://buy.stripe.com/...  Then the site's buttons can be pointed at them.

   NEVER put a Stripe secret or restricted key (they start with sk_ or rk_)
   anywhere in this project. Everything in it is public. The build stops if it finds one.

   The addresses of the full program pages are NOT stored here or anywhere in this project.
   They are set as the environment variables PROGRAM_PATH_IGNITE, _FORGE and _ENGINE (see vite.config.js).
   ========================================================================= */
export const CONFIG = {
  checkout: {
    ignite: '', // IGNITE Payment Link
    forge: '', // FORGE Payment Link
    engine: '', // ENGINE Payment Link
  },
};
