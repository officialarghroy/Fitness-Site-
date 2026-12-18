/* =========================================================================
   Checkout: Stripe Payment Links
   Paste each program's Payment Link between its quotes below.
   A Payment Link looks like https://buy.stripe.com/...
   Until a link is pasted, that program's button shows "Coming soon" and does nothing.

   Never put a program page address (/p/...) in this file: everything here is public,
   so anyone could open the program without paying.

   NEVER put a Stripe secret or restricted key (they start with sk_ or rk_)
   anywhere in this project. Everything in it is public. The build stops if it finds one.
   ========================================================================= */
export const CONFIG = {
  checkout: {
    ignite: '', // IGNITE Payment Link
    forge: '', // FORGE Payment Link
    engine: '', // ENGINE Payment Link
  },
};
