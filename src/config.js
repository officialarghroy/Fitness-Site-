/* =========================================================================
   Checkout: Stripe Payment Links
   Paste each program's Payment Link between its quotes below.
   A Payment Link looks like https://buy.stripe.com/...

   NEVER put a Stripe secret or restricted key (they start with sk_ or rk_)
   anywhere in this project. Everything in it is public. The build stops if it finds one.
   ========================================================================= */
export const CONFIG = {
  checkout: {
    ignite: '', // IGNITE Payment Link
    forge: '', // FORGE Payment Link
    engine: '', // ENGINE Payment Link
  },

  /* FOR NOW: until a Payment Link is pasted above, that program's button says "View <PROGRAM>"
     and opens the program for free.
     WHEN YOU START SELLING: delete this whole "preview" block. Everything in this file is public,
     so while these addresses are here anyone can find them and open the programs without paying. */
  preview: {
    ignite: '/p/ignite-bcb65547b1',
    forge: '/p/forge-13bf64e678',
    engine: '/p/engine-bc6f9b85d4',
  },
};
