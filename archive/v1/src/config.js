/* =========================================================================
   Fill these in before launch. Nothing else in the code needs to change.
   ========================================================================= */
export const CONFIG = {
  /* Stripe Payment Links (or any hosted checkout URL).
     The selected program is appended as ?client_reference_id=<program>. */
  checkout: {
    program: '',            // $89 one-time
    allAccessAnnual: '',    // $288/yr, 7-day trial
    allAccessMonthly: '',   // $39/mo, 7-day trial
    coached: '',            // $179/mo application form or checkout
  },

  /* POST endpoint that accepts JSON { email, source, quiz } and adds the
     contact to your email platform (e.g. a Netlify/Vercel function → Klaviyo/Kit).
     Leave empty during development: forms will show a success state without sending. */
  emailEndpoint: '',

  /* Analytics: events go to window.dataLayer and window.posthog if present.
     Load those scripts only after cookie consent. */
  debugEvents: false,
};
