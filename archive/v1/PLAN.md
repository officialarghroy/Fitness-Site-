# TEMPER: Landing Page Master Plan

> A sales page for fitness programs: strategy, copy, design, motion and build.
> Plan v1, Dec 14, 2026. No code yet.
> Everything in `[square brackets]` is a placeholder. Replace it with real data before launch.

---

## 0. The short version

**TEMPER** is a premium, dark, cinematic landing page for adaptive training programs. One idea holds it together. Steel gets stronger through cycles of heat, rest and repetition, and so do you.

That idea drives:

- **The name.** To *temper* steel is to harden it through heat cycles. *Temper* also means composure under pressure.
- **The sales mechanism.** The *Temper Method*: Heat → Hold → Harden.
- **The palette.** The real colours steel turns as it is tempered: straw, bronze, violet, blue.
- **The signature animation.** A molten-metal WebGL surface that cools from glowing ember to blue steel as you scroll, then heats up again at the final call to action.

The page has one job: get a visitor into a **60-second program quiz**, then into a **7-day free trial**. It is built with Astro, GSAP and one small shader. The target is a **sub-2s LCP on mid-range phones**, even with the heavy motion.

---

## 1. Assumptions (everything I invented)

| Decision | My call | Why |
|---|---|---|
| Brand | **TEMPER** | Short, ownable, meaningful in two ways, and it gives us a whole visual system |
| Product | 3 programs delivered in an app (iOS, Android, web) | Programs plus an app sell better than PDFs, and they allow a subscription |
| Audience | 26–40, has trained on and off, busy | The largest segment that buys programs |
| Main offer | **All Access** subscription with a 7-day free trial | Where the lifetime value is |
| Prices | $89 one-time, or $39/mo, or $24/mo billed annually, or $179/mo coached | Classic three-tier anchor (see §3) |
| Main conversion | Quiz → recommended program → free trial checkout | A quiz commits the visitor and personalizes the result |
| Launch timing | **Live before Jan 1, 2027.** First cohort starts **Monday, Jan 4** | January is the biggest buying window of the year for fitness |
| Market | English, US first, USD | Easy to localize later |
| Traffic | 70–80% mobile, mostly paid social and creator content | So the design is mobile-first |

---

## 2. Brand foundation

### Name and line
- **TEMPER** (verb): to harden steel by heating and cooling it in cycles. (Noun): composure under pressure.
- **Hero line:** *Get built. Not burned out.*
- **Brand sign-off** (footer, OG image, social): *Training, tempered.*

### Positioning
> For busy people who have trained on and off for years without lasting results, TEMPER is the training program that adapts to your performance every week, so progress compounds instead of resetting. Free workouts are random and personal trainers are expensive. TEMPER gives you coach-built programming that does the thinking for you, for less than a dollar a day.

### Audience
| Segment | Share | Profile | Main pain | What they want |
|---|---|---|---|---|
| **The Restarter** (primary) | ~60% | 26–40, desk job, maybe kids, has started 5+ programs | Effort with nothing visible to show for it | A plan that thinks for them, and visible change |
| **The Plateaued Lifter** | ~25% | Trains consistently, progress has stalled | Spinning their wheels | Smarter progression |
| **The Hybrid-Curious** | ~15% | Wants to be strong *and* fit, maybe has a race booked | Strength and cardio fight each other | One plan that does both |

### Voice
Direct, with a calm intensity. A coach, not a drill sergeant. Short sentences. Reading level of US grade 6–8.

- **Do:** use specific numbers, second person, strong verbs, and be honest about the effort.
- **Don't:** "beast mode," shame, "no excuses," miracle claims, emojis or exclamation marks.

| ✗ | ✓ |
|---|---|
| "Unleash your inner beast and crush your goals!!" | "Show up for 45 minutes. The plan handles the rest." |

---

## 3. Offer architecture

### Programs (what they're buying)
| Program | Promise | Length | Days | Session | Where | Levels |
|---|---|---|---|---|---|---|
| **IGNITE** | Lose fat, keep the muscle | 12 wks | 3–5 | 35–45 min | Gym or home | Foundation / Build / Advanced |
| **FORGE** | Build visible muscle | 12 wks | 3–5 | 45–60 min | Gym (home edition available) | Foundation / Build / Advanced |
| **ENGINE** | Strong *and* fit (hybrid) | 16 wks | 4–5 | 45–60 min | Gym + running | Build / Advanced |

### Pricing (how they buy)
| Tier | Price | Role on the page |
|---|---|---|
| **Program** | $89 one-time | For people who hate subscriptions. Also makes All Access look like more for the money |
| **All Access ★** | $39/mo, or **$24/mo billed annually ($288/yr, save 38%)**, with a 7-day free trial | **The main product.** Pre-selected and visually dominant |
| **Coached** | $179/mo | A real upsell. It also anchors the price, so $24/mo feels small |

### Risk reversal
- 7-day free trial on All Access.
- 30-day money-back guarantee on every tier.

### Ethical urgency only
- **"Cohort 01 starts Monday, Jan 4."** Everyone who joins by then starts the same block together, with a community challenge. The deadline is real and tied to a date.
- No fake countdown timers. No invented "only 3 left" claims.

### Annual bonus stack (adds value without discounting)
"New Year Kickstart":
- A 2-week Foundation primer
- A nutrition quick-start guide
- One video form review by a coach

---

## 4. Conversion strategy

### Funnel
```
Ad / creator → Hero → Quiz (in-page) → Recommended program → Stripe Checkout (trial) → Welcome email + app download
                  └→ Pricing → Checkout
Quiz email capture ("Email me my plan") → 5-email nurture → trial
```

### One primary action
- Every primary button says **"Find my program"** and scrolls to the quiz.
- Pricing buttons go straight to checkout.
- Nothing else competes for attention: no blog and no social links in the nav.

### Where the CTAs go
| Location | CTA | Goes to |
|---|---|---|
| Nav (sticky) | Find my program | Quiz |
| Hero | Find my program + "See how it works" | Quiz / 45-sec video modal |
| End of Method | Find my program | Quiz |
| Under the programs | Start [PROGRAM] free · "Not sure? Take the quiz" | Checkout / Quiz |
| Quiz result | Start my free week | Checkout with the program pre-selected |
| End of Results | Find my program | Quiz |
| Pricing | Buy a program / Start 7-day free trial / Apply for coaching | Checkout / application form |
| Final section | Find my program | Quiz |
| Mobile sticky bar | Find my program | Quiz |

### Objection map
| Objection | Where the page answers it |
|---|---|
| "I don't have time" | Hero sub ("45 minutes"), program specs, FAQ |
| "I've failed before" | Problem section ("You're not lazy, you're unprogrammed"), Method, FAQ on missed weeks |
| "I'm a beginner" | Quiz levels, FAQ |
| "I don't have a gym" | "Gym or home" tags, quiz Q4 |
| "It's too expensive" | Comparison table (79¢/day vs. a trainer) |
| "Does it actually work?" | Results, coaches' credentials, guarantee |
| "Subscription trap" | Trial reminder microcopy, 2-tap cancel, guarantee |
| "I have an injury" | Exercise-swap feature, FAQ |

### Proof, strongest first
Use only what is real. A page that is honest but thin converts better than one caught faking.
1. Real transformation photos with name and timeframe
2. Video testimonials
3. Specific outcome stats
4. Star rating with review count
5. Member count
6. Press mentions

---

## 5. Page architecture

| # | Section | What it does | Signature motion |
|---|---|---|---|
| 0 | Nav | Orientation and a persistent CTA | Hides on scroll down, returns as glass on scroll up |
| 1 | **Hero** | Hook, promise, first CTA | Molten shader with cursor heat, kinetic headline; the hero video shrinks into a card as you scroll |
| 2 | Proof strip | Instant credibility | Infinite marquee that reacts to scroll speed |
| 3 | **Problem** | Reframes past failure and creates the need for a program | Words light up as you scroll |
| 4 | **Temper Method** | The unique mechanism | Pinned 3-phase sequence; a steel bar cools from ember to blue |
| 5 | **Programs** | Shows the product | Cursor spotlight on cards, hover video, card expands into a full detail view |
| 6 | **Quiz** | Personalizes and commits | Step transitions; the result card "forges" in |
| 7 | App | Makes the product tangible | Pinned phone; screens swap for each feature |
| 8 | **Results** | Proof | Before/after drag slider, rolling-digit stats, two marquees |
| 9 | Coaches | Authority | Duotone portrait with parallax |
| 10 | Comparison | Justifies the price | Checkmarks draw in sequence |
| 11 | **Pricing** | The decision | Animated temper-gradient border, digits roll when you switch billing |
| 12 | Guarantee | Removes the risk | Rotating embossed seal that "stamps" in |
| 13 | FAQ | Last objections | Smooth accordions |
| 14 | **Final CTA** | The close | Shader returns at full heat, giant type, magnetic button |
| 15 | Footer | Trust and legal | Oversized wordmark rises from below |
| Global | Sticky mobile CTA, Temper progress rail, grain, contextual cursor (desktop) | | |

### The page's temperature
The page starts **hot**: the hero is ember and molten. It **cools** through Problem (cold steel, no glow) and runs through the temper spectrum in Method. It stays warm and neutral through Programs, Results and Pricing. It **reheats** at the final CTA.

The visitor feels the forge cycle without being told about it.

---

## 6. Copy deck

### 6.0 Meta
- **Title:** `TEMPER — Training Programs That Adapt to You`
- **Meta description:** `Coach-built programs that adapt to you every week. Fat loss, muscle or hybrid. 45-min sessions, gym or home. Start your 7-day free trial.`
- **OG image line:** *Get built. Not burned out.* over the molten hero frame.

### 6.1 Nav
`TEMPER` · Method · Programs · Results · Pricing · FAQ · Log in · **[Find my program]**
On mobile: logo · **[Start free]** · menu.

### 6.2 Hero
```
┌────────────────────────────────────────────────────────────────────┐
│ TEMPER   Method  Programs  Results  Pricing  FAQ   [Find my program]│
│                                     ░▒▓ slow-motion athlete loop ▓▒░│
│ ADAPTIVE TRAINING PROGRAMS — GYM OR HOME   molten shader + heat haze│
│                                                                    │
│ GET BUILT.                                                         │
│ NOT BURNED OUT.                                                    │
│                                                                    │
│ Coach-built programs that adjust to your performance every week…   │
│ [ Find my program → ]    ▶ See how it works (0:45)                  │
│ 60-second quiz · 7-day free trial · Cancel anytime                 │
│                                                                    │
│ ★★★★★ [4.9] · [38,000+] training this week     COHORT 01 · MON JAN 4│
└────────────────────────────────────────────────────────────────────┘
```
- **Eyebrow (mono):** ADAPTIVE TRAINING PROGRAMS — GYM OR HOME
- **H1:** **Get built. Not burned out.**
- **Sub:** Coach-built programs that adjust to your performance every week. You show up for 45 minutes. The plan decides the rest: what to lift, how heavy, when to push and when to back off.
- **Primary CTA:** Find my program →
- **Microcopy:** 60-second quiz · 7-day free trial · Cancel anytime
- **Secondary CTA:** ▶ See how it works (0:45)
- **Proof line:** ★★★★★ [4.9] from [12,400] reviews · [38,000+] people training this week
- **Corner tag:** COHORT 01 · STARTS MON JAN 4

**H1 variants for A/B testing**
- A (control): *Get built. Not burned out.*
- B (pattern interrupt): *You're not lazy. You're unprogrammed.*
- C (outcome and timeframe): *Twelve weeks. One plan. Proof in the mirror.*

### 6.3 Proof strip (marquee)
[4.9★ App Store] · [38,000+ members] · [2.1M sessions logged] · [+21% average strength in 12 weeks] · Built by certified coaches · Gym or home · Sessions from 35 min

### 6.4 Problem
- **Eyebrow:** 01 — THE REAL PROBLEM
- **H2:** **You're not lazy. You're unprogrammed.**
- **Body** (lights up word by word as you scroll; the bold phrases turn ember):
  > You've done the random YouTube workouts. The 30-day challenges. The influencer split you screenshotted at 1 a.m. You sweat, you get sore, it feels like you're doing something. Six months later, the mirror hasn't moved.
  > That's not a discipline problem. **It's a planning problem.** Bodies change when the work gets progressively harder, in the right order, with the right recovery. Random workouts don't do that. **A program does.**
- **Three pain cards:**
  - **Program hopping.** Every new plan resets your progress to zero. Six restarts a year means six first weeks.
  - **Guessing the weight.** Same dumbbells, same reps, same body. Muscles adapt to whatever you repeat.
  - **All-or-nothing weeks.** Miss two sessions and the whole plan collapses. So you start over. Again.
- **Transition line:** You don't need more motivation. You need a better system.

### 6.5 The Temper Method
- **Eyebrow:** 02 — THE TEMPER METHOD
- **H2:** **Steel gets stronger the same way you do.**
- **Intro:** Blacksmiths don't toughen steel by hitting it harder. They heat it, let it rest, and repeat, and every cycle leaves it stronger than the last. Your training should work the same way. Ours does.

| Phase | Title | Copy | Data chip |
|---|---|---|---|
| **01 · HEAT** | Targeted stress | Every session works one goal (strength, muscle or engine) with weights calibrated to you. No junk volume. No filler circuits. No guessing. | `CALIBRATED LOADS · EVERY SET` |
| **02 · HOLD** | Planned recovery | Deload weeks, sleep and stress check-ins, and sessions that flex when life gets loud. Recovery isn't time off. It's where the change actually happens. | `AUTO-DELOAD · EVERY 4TH WEEK` |
| **03 · HARDEN** | Progress that compounds | Log your sets and the app recalibrates next week automatically. Every block starts where the last one ended, so you never start from zero again. | `RECALIBRATED · WEEKLY` |

- **CTA:** Find my program →

### 6.6 Programs
- **Eyebrow:** 03 — PROGRAMS
- **H2:** **What are you building?**
- **Sub:** Three programs, with levels for every starting point. The quiz puts you in the right one.

**IGNITE** · `FAT LOSS`
- **Lose fat. Keep the muscle.**
- `12 WEEKS · 3–5 DAYS · 35–45 MIN · GYM OR HOME`
- Strength training that protects your muscle while you cut
- Short conditioning finishers instead of hour-long cardio
- Daily step and protein targets you can actually hit
- **CTA:** Start IGNITE free →

**FORGE** · `MUSCLE`
- **Build muscle you can see.**
- `12 WEEKS · 3–5 DAYS · 45–60 MIN · GYM (HOME EDITION)`
- Hypertrophy blocks where the weights progress themselves
- Weak-point weeks for the body parts that lag behind
- A physique check-in every 4 weeks
- **CTA:** Start FORGE free →

**ENGINE** · `HYBRID`
- **Strong and fit. Not one or the other.**
- `16 WEEKS · 4–5 DAYS · 45–60 MIN · GYM + RUN`
- Strength and running in one plan, without one undoing the other
- Builds to a 5K, a 10K or a hybrid fitness race
- An engine test every 4 weeks to track your fitness
- **CTA:** Start ENGINE free →

**Under the cards:** Not sure which one? **Take the 60-second quiz →**

**Expanded detail view (opens when a card is clicked):**
- 12- or 16-week phase timeline (Weeks 1–4 Foundation / 5–8 Build / 9–12 Peak)
- A sample training day
- Equipment list
- **Who it's for / Who it's not for.** The "not for" line builds trust.

### 6.7 Quiz
- **Eyebrow:** 04 — FIND YOUR PROGRAM
- **H2:** **Your program in 60 seconds.**

| # | Question | Options |
|---|---|---|
| 1 | What are you building? | Lose fat · Build muscle · Get strong *and* fit · Honestly, all of it |
| 2 | How long have you been training? | Just starting · Less than a year · 1–3 years · 3+ years |
| 3 | How many days a week can you *really* train? <br>*Be honest. Consistency beats ambition.* | 3 · 4 · 5+ |
| 4 | Where will you train? | Full gym · Home with dumbbells · Mostly bodyweight |

**Mapping rules:**
- Goal sets the program:
  - Fat → IGNITE
  - Muscle → FORGE
  - Strong and fit → ENGINE
  - "All of it" → IGNITE if 3 days, otherwise ENGINE
- Experience sets the level:
  - Just starting, or under 1 year → Foundation
  - 1–3 years → Build
  - 3+ years → Advanced
- Days set the schedule.
- Location sets the edition:
  - ENGINE with no gym → IGNITE Home, with a note.
  - Bodyweight only → IGNITE Home Foundation.
- ENGINE has no Foundation level and needs 4+ days:
  - ENGINE + beginner, or ENGINE + 3 days → IGNITE (Foundation or Build), with the note *"ENGINE unlocks once you've built your base."* This turns a mismatch into an upgrade path.

**Result card:**
- `YOUR MATCH`
- **FORGE · Level 2 · 4 days a week**
- *(dynamic)* You've trained before and you want visible muscle. FORGE Level 2 starts with four sessions a week, calibrated to your current strength, and progresses every week.
- **CTA:** Start my free week →
- **Secondary:** Email me my plan `[email]`. *We'll send your first week of workouts. No spam.*

### 6.8 The app
- **Eyebrow:** 05 — THE APP
- **H2:** **A coach in your pocket. Without the $400 invoice.**

| Feature | Copy | Screen micro-animation |
|---|---|---|
| Today's session, ready | Open the app and hit start. Warm-up, sets, reps, rest timer. Zero planning. | Session card slides up; timer ticks |
| Weights that update themselves | Hit your reps and next week goes up. Miss them and it adjusts. No spreadsheets, no guesswork. | `62.5 kg → 65 kg` digits roll |
| Every exercise, demonstrated | [300+] HD demos filmed from three angles, with the cues coaches actually use. | Demo video thumbnail loops |
| Swap anything | Machine taken? Tap swap. You get an equivalent exercise with the same training effect. | Exercise card flips |
| Nutrition without the meal plan | Calorie and protein targets plus a flexible meal builder. Eat food you like and hit your numbers. | Macro rings fill |
| Progress you can see | Strength curves, body measurements and a photo timeline that shows what the mirror misses. | Chart line draws |

- **Footnote:** iOS · Android · Web · Works offline in gyms with no signal.

### 6.9 Results
- **Eyebrow:** 06 — RESULTS
- **H2:** **Proof, not promises.**
- **Stats (rolling digits):**
  - [92%] still training at week 12
  - [+21%] average strength gain
  - [4.9★] from [12,400] reviews
- **Before/after slider:** [Real member], [age], [program], [weeks]. Same pose, light and time of day.
- **Testimonials.** These are *format templates only*. Every quote must come from a real, consenting member.
  - "[I'd started and quit four programs in two years. This is the first one I finished, and then I signed up for the next block.]" — [Name], [34] · FORGE · 12 weeks
  - "[45 minutes, four mornings a week, before the kids wake up. Down [9 kg] and lifting more than I did at 25.]" — [Name], [41] · IGNITE · 16 weeks
  - "[I ran my first 10K and deadlifted twice my bodyweight in the same month.]" — [Name], [29] · ENGINE · 16 weeks
- **Disclosure (required, visible, not hidden):** Real members. Results vary with starting point, consistency and nutrition. Featured members completed at least [80%] of their sessions. [Disclose any compensation or free access.]
- **CTA:** Find my program →

### 6.10 Coaches
- **Eyebrow:** 07 — THE COACHES
- **H2:** **Built by coaches. Not by influencers.**
- **Body:** Every TEMPER program is written by credentialed strength coaches with [40+ combined years] of coaching everyone from first-timers to competitive athletes. Then it's tested on real members for [12] weeks before it ships.
- **Head coach card:**
  - [Name], Head of Programming
  - [CSCS, MSc Exercise Science]
  - *"The best program is the one you finish. So we build programs people finish."* (proposed quote; the coach must approve it)
- **Credentials row:** [CSCS] · [NASM] · [Precision Nutrition]. Only list real ones.

### 6.11 Comparison
- **Eyebrow:** 08 — THE MATH
- **H2:** **Better than free. Cheaper than a trainer.**

| | Free workouts | Personal trainer | **TEMPER** |
|---|---|---|---|
| Structured progression | ✗ | ✓ | **✓** |
| Adapts to you every week | ✗ | ✓ | **✓** |
| Available at 5 a.m. | ✓ | ✗ | **✓** |
| Form guidance | Hit or miss | ✓ | **✓** |
| Nutrition targets | ✗ | Sometimes | **✓** |
| Cost per month | $0 | $400–$800 | **$24** |

- **Line:** 79¢ a day. Less than the coffee you drink before training.

### 6.12 Pricing
- **Eyebrow:** 09 — PRICING
- **H2:** **Start free. Stay because it works.**
- **Toggle:** Monthly | **Annual: save 38%** (annual is the default)

| PROGRAM | ALL ACCESS ★ MOST CHOSEN | COACHED |
|---|---|---|
| **$89** one-time | **$24/mo** billed annually ($288) · or $39 monthly | **$179/mo** |
| *One program. Yours to keep.* | *Every program. Every new block.* | *Everything, plus a human.* |
| One 12- or 16-week program, all levels | All 3 programs, every level | Everything in All Access |
| Full exercise library | A new training block every month | Your own coach, with weekly check-ins |
| App access for your program | Adaptive weights and nutrition targets | Video form reviews within 24 h |
| Lifetime access | Switch programs anytime; progress carries over | Plan adjusted around your life, injuries and goals |
| | Member community and monthly challenges | Direct messaging |
| | *Annual:* New Year Kickstart bonus | |
| **[Buy a program]** | **[Start 7-day free trial]** | **[Apply for coaching]** |
| | $0 today. We'll remind you 2 days before your trial ends. Cancel in 2 taps. | [Each coach takes a maximum of 30 athletes.] |

- **Below the cards:** Every plan includes our 30-day money-back guarantee · Secure checkout by Stripe · Apple Pay · Google Pay.
- **Auto-renewal terms beside the trial button:** After 7 days, $288/year (or $39/month) until you cancel. Cancel anytime in the app or online.

### 6.13 Guarantee
- **Seal text (rotating):** `30-DAY TEMPER GUARANTEE · 30-DAY TEMPER GUARANTEE ·`
- **H2:** **Do the work for 30 days. Love it, or it's free.**
- **Body:** Follow your program for 30 days. If you don't feel stronger, fitter and more in control of your training, email us and we'll refund every cent. No forms. No interrogation.

### 6.14 FAQ
1. **I'm a complete beginner. Is this too much?** No. Every program has a Foundation level that teaches the movements first and builds from your real starting point. The quiz places you there.
2. **I can only train at home.** IGNITE and FORGE both have home editions built for dumbbells, or bodyweight only. Pick "home" in the quiz.
3. **How long are the sessions?** 35–60 minutes, depending on the program. Every session shows its length before you start, and there's a 30-minute "short on time" version for busy days.
4. **Do I have to follow a diet?** No meal plans. You get calorie and protein targets and a flexible meal builder. Eat food you like and hit your numbers.
5. **What if I miss a session, or a whole week?** Nothing breaks. The plan shifts your week, and after a longer break it eases you back in. You never restart from zero.
6. **I have an old injury.** Swap any exercise for an equivalent that works around it. Coached members get a plan built around it. For anything serious, check with your doctor or physio first.
7. **How does the free trial work?** $0 today and full access for 7 days. We remind you 2 days before it ends. Cancel in two taps and you won't be charged.
8. **Can I switch programs?** On All Access, anytime. Your strength data carries over, so the new program starts at the right weights.
9. **What do I need?** A phone (iOS or Android) or a browser. The app works offline.

### 6.15 Final CTA
- **Eyebrow:** COHORT 01 STARTS MONDAY, JAN 4
- **H2 (giant):** **The next 12 weeks will pass anyway.**
- **Sub:** Make them count. Take the 60-second quiz, start your free week tonight, and let the plan do the thinking.
- **CTA:** Find my program →
- **Micro:** 7-day free trial · 30-day guarantee · Cancel anytime

### 6.16 Footer
- Giant `TEMPER` wordmark, cropped at the bottom edge
- **Columns:**
  - Programs (IGNITE / FORGE / ENGINE)
  - Company (About, Coaches, Careers)
  - Support (Help center, Contact, Cancel subscription)
  - Legal (Terms, Privacy, Cookies, Refund policy)
- **Newsletter:** *One training insight a week. Two-minute read. No fluff.* `[email]` [Subscribe]
- **Health disclaimer:** Consult a physician before starting any exercise program. TEMPER does not provide medical advice.
- **Bottom line:** © 2026 TEMPER · *Training, tempered.*

### 6.17 Sticky mobile bar (appears after the hero)
`7-day free trial` · **[Find my program →]**
It hides while the Pricing or Final CTA section is on screen, so two CTAs never compete.

### 6.18 Quiz nurture emails (for people who leave their email)
1. Your plan + Week 1 workouts (sent immediately)
2. Why you stalled before: the planning problem (day 1)
3. A member story in your program (day 3)
4. "45 minutes, 4 days": what a real week looks like (day 5)
5. Cohort 01 starts Monday. Your free week is waiting (day 6)

---

## 7. Visual design system

### 7.1 Colour
| Role | Token | Hex | Use |
|---|---|---|---|
| Background | `carbon` | `#0A0A0B` | Page |
| Surface | `graphite` | `#131315` | Raised sections |
| Surface 2 | `iron` | `#1C1D20` | Cards, inputs |
| Line | `hairline` | `rgba(242,238,232,.08)` | Borders and dividers |
| Text 2 | `ash` | `#8C8C93` | Secondary text (≈5.9:1 on carbon ✓) |
| Text 1 | `bone` | `#F2EEE8` | Main text (≈17:1 ✓) |
| **Action** | `ember` | `#FF4D1A` | **CTAs and key highlights only.** Button text is carbon (≈6.3:1 ✓) |
| Glow | `molten` | `#FFB547` | Hover glows, shader core |
| Temper 1 | `straw` | `#E8C46A` | Spectrum |
| Temper 2 | `bronze` | `#B8753A` | Spectrum |
| Temper 3 | `violet` | `#6D4BA6` | Spectrum |
| Temper 4 | `temper-blue` | `#2F63D6` | Spectrum |
| Temper 5 | `ice` | `#9BB9EE` | Spectrum, cool highlights |

**Ratio:** 85% neutrals, 10% temper spectrum (gradients, progress rail, data), 5% ember.
Ember is used so sparingly that every button stands out. Ember text never goes on a coloured background.

### 7.2 Typography
| Role | Typeface | Settings |
|---|---|---|
| Display | **Archivo** (variable: weight 100–900, width 62–125, free, OFL) | Uppercase, weight 800, width 68–75. **The width axis animates on scroll**, so headlines "stretch" as they arrive |
| Text | **Geist** (variable, OFL) | 400/500 |
| Data and labels | **Geist Mono** | 500, uppercase, tracking 0.12em: eyebrows, specs, prices, stats |

Premium upgrade if there's budget: *PP Formula Condensed* or *Neue Haas Grotesk Display* for headlines.

| Style | Size (fluid) | Line height | Tracking |
|---|---|---|---|
| Display XXL (hero, final) | `clamp(3.75rem, 12vw, 13rem)` | 0.86 | −0.02em |
| H2 | `clamp(2.5rem, 6.5vw, 6.5rem)` | 0.9 | −0.015em |
| H3 | `clamp(1.5rem, 2.2vw, 2.125rem)` | 1.05 | −0.01em |
| Body L | `1.25rem` | 1.5 | 0 |
| Body | `1.0625rem` | 1.6 | 0 |
| Label (mono) | `0.75rem` | 1.2 | 0.12em |

### 7.3 Layout
- **Grid:**
  - Desktop: 12 columns, 1440 max width, 32px gutters, 5vw margins
  - Tablet: 6 columns
  - Mobile: 4 columns, 20px margins
- **Spacing:** 4/8 base. Section padding is `clamp(6rem, 14vh, 12rem)`.
- **Composition:** editorial and asymmetric. Headlines are left-aligned and bottom-weighted, with large negative space. Every section has one dominant element.
- **Radius:** 4px for buttons and inputs (industrial, precise). 16px for media and cards.

### 7.4 Texture and light
- **Film grain:** 3–4% opacity, one tiny noise tile shifted with `steps()`. Nearly free in performance terms.
- **Light, not fills:** soft radial glows behind content, tinted to the section's "temperature." No flat rainbow gradients.
- **Hairlines:** 1px borders at 8% bone. They draw in on reveal.

### 7.5 Art direction for imagery
- Low-key lighting, a single hard rim light and haze, with chalk dust caught in the beam.
- Grade: crushed but not clipped blacks, warm highlights, desaturated except skin and ember. **One shared colour grade (LUT) for every frame.**
- Real bodies at different levels. Effort and focus, not posing. No stock-photo smiles.

### 7.6 Core components
- **Primary button:** ember fill, carbon text, arrow nudges on hover. A fill sweep plays on press. Magnetic on desktop.
- **Ghost button:** hairline border, bone text, border lights up on hover.
- Eyebrow label (mono, with a numbered section index)
- Spec chips (mono)
- Program card
- Quiz option tile (min 56px tall)
- Pricing card (featured variant has the animated border)
- Stat block (rolling digits)
- Accordion
- Before/after slider
- Marquee
- Sticky CTA bar
- Video modal
- Temper progress rail

---

## 8. Motion system

### 8.1 Principles
1. **Heat follows attention.** Motion reinforces hierarchy. One hero moment per section, never more.
2. **Heavy, not floaty.** Things move like they have mass: fast start, long settle. Only toggles spring.
3. **Scroll is the timeline.** Story sequences are tied to scroll, so the visitor controls the pace.
4. **Compositor-only.** Animate only `transform`, `opacity` and `clip-path` (plus `filter` on small elements). Never animate layout properties.
5. **Graceful tiers.** Every effect has a lighter mobile version and a reduced-motion version (§8.4).

### 8.2 Tokens
| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.16, 1, .3, 1)` (expo) | Reveals, entrances |
| `--ease-in-out` | `cubic-bezier(.76, 0, .24, 1)` (quart) | Masks, wipes, section transitions |
| `--ease-spring` | CSS `linear()` spring | Toggles, magnetic return |
| `--dur-micro` | 180ms | Hover, press |
| `--dur-ui` | 450ms | Accordions, toggles, quiz steps |
| `--dur-reveal` | 900ms | Section reveals |
| `--dur-hero` | 1400ms | Hero intro |
| Stagger | 35ms per character, 80ms per item | |

### 8.3 Signature moments
| ID | Moment | How it works |
|---|---|---|
| **A** | **Hero ignition** | 0ms: poster and H1 text are already painted (they are the LCP). 100ms: H1 lines rise from a masked baseline while the font width expands from 62 to 75. 600ms: sub and CTA rise. When the shader is ready, it crossfades over the poster across 800ms. **Never blocks first paint. No preloader screen.** |
| **B** | **Cursor heat** | The shader's heat-haze distortion and glow radius follow the pointer with easing. When idle, the metal slowly "breathes." |
| **C** | **The cooling** (Hero → Problem) | Over the first 100vh of scroll: the hero video scales 1 → 0.86 and its corners round 0 → 16px into a card; the shader's `temperature` drops 1.0 → 0.2 (ember → blue steel); the H1 drifts up at 0.6× speed. |
| **D** | **Word illumination** | Problem paragraph words go from 14% to 100% opacity, tied to scroll. Key phrases flip to ember. |
| **E** | **Method pin** (desktop) | Pinned for about 300vh. A steel bar, **drawn by the same shader as the hero with different settings**, glows at each phase's temperature. The big numeral rolls 01 → 02 → 03 and the text swaps with mask wipes. A bottom rail fills through the temper spectrum. |
| **F** | **Program cards** | A spotlight follows the cursor on the card border. Subtle 3D tilt (max 4°). After hovering for 150ms, a preview video fades in. "See full program" morphs the card into a full-screen sheet (View Transitions API, with a fade fallback). |
| **G** | **Quiz** | An ember fill sweeps across the chosen tile, then the quiz advances after 250ms. Steps slide with clip-path wipes. The progress bar fills through the temper spectrum. On the result, the card "heats" with a glow sweep and the program name scrambles from mono letters into display type. |
| **H** | **Phone sequence** | The phone is pinned while feature text scrolls past. The active feature's hairline fills, and the screen crossfades with its own micro-animation (see 6.8). |
| **I** | **Results** | Drag slider with inertia; the cursor reads "DRAG." Stats roll like an odometer. The two testimonial marquees run in opposite directions and skew with scroll speed (max 6°). They pause on hover. |
| **J** | **Pricing** | The featured card's border is a slowly rotating temper gradient (CSS `@property --angle`, 8s loop). The toggle pill springs, and prices roll digit by digit. |
| **K** | **Guarantee seal** | Text rotates along a circular path. On entry, the seal "stamps": scale 1.15 → 1 with a 2px shake. |
| **L** | **Final CTA** | The shader returns at full heat, the headline lines scale in from 0.92, and the CTA is magnetic (pulls up to 12px toward the cursor). A "GET BUILT — NOT BURNED OUT —" marquee runs underneath. |
| **M** | **Footer** | The giant wordmark rises from a mask and stays cropped at the bottom edge. |
| Global | **Temper rail** | A 2px vertical rail on the right edge (desktop) fills through the spectrum as you scroll, with a tick for each section. |
| Global | Nav | Hides on scroll down. Returns on scroll up with a blurred glass background. |
| Global | Contextual cursor (desktop only) | A small dot that turns into a label over interactive media: "PLAY," "DRAG," "VIEW." It hides over text inputs. |
| Global | Smooth scroll | Lenis inertia scroll on desktop pointers only. Touch devices keep native scroll. |

**Efficiency trick:** one fragment shader serves three moments (hero, Method bar, final CTA). Only its settings change: `temperature`, `pointer` and `intensity`. One small file, a lot of impact.

### 8.4 Device tiers
| Tier | Who | What they get |
|---|---|---|
| **A: Full** | Desktop or laptop with a fine pointer, WebGL2, ≥8 GB memory | Everything above |
| **B: Mobile** | Modern phones and tablets | Shader at half resolution, capped at 30fps. Pins of at most 150vh. Method becomes 3 stacked cards that colour with scroll. The phone sequence becomes a swipe carousel. No tilt, magnetic effects or custom cursor. Native scroll |
| **C: Lite** | `prefers-reduced-motion`, Save-Data, ≤2 GB memory, or the shader runs slowly in practice (more than 20ms per frame for 30 frames) | Static poster, no autoplay video, no pins (plain stacked layout), static marquees. Fades of 200ms or less only |

There is also a "Reduce motion" switch in the footer for anyone who wants it, whatever their OS setting.

---

## 9. Asset plan

### Video loops
6–8 seconds each, shot slow-motion and played at 24fps, all with the same grade.

| # | Shot | Used in |
|---|---|---|
| 1 | Barbell deadlift lockout, rim-lit, chalk dust in the beam | Hero |
| 2 | Sled push and kettlebell swings, breath visible | IGNITE card |
| 3 | Slow dumbbell or cable work, close on the muscle | FORGE card |
| 4 | Track sprint cut into a deadlift | ENGINE card |
| 5 | Dumbbell session in a dark apartment, lit by a window | Home edition / FAQ |
| 6 | Details: chalked hands, plates loading, phone on a bench with the app open | App section |
| 7 | 45-second "how it works" explainer, captioned | Hero video modal |

### Stills
- 1–3 coach portraits
- 3–6 consented member before/afters (same pose, lighting and time of day)
- 6 app screens (ideally the real product UI; otherwise designed in Figma)

### Brand
- Wordmark
- Favicon and app icon
- OG image (1200×630)
- Rotating seal (SVG)

### Before the shoot happens
- Use licensed stock footage graded to the same LUT.
- AI imagery only for abstract textures. **Never for people presented as members, coaches or results.**

---

## 10. Tech stack and performance

### 10.1 Stack
| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro** (static output and islands) | Ships zero JS by default. Only interactive parts get JS |
| Styling | Modern vanilla CSS: custom properties, cascade layers, nesting, container queries, `@property` | No runtime. Tokens map 1:1 to §7 |
| Animation | **GSAP** (ScrollTrigger and SplitText, now free) + **CSS scroll-driven animations** for simple reveals | GSAP for the pinned sequences; native CSS for the rest, running off the main thread |
| Smooth scroll | **Lenis** (~4 KB) | Desktop only |
| WebGL | **OGL** (~10 KB gz) + one custom shader | About 15× smaller than Three.js |
| Interactivity | Vanilla TypeScript islands (quiz, pricing toggle, slider) | Tiny. Preact only if quiz state grows |
| Checkout | **Stripe Checkout** (hosted) + Apple Pay / Google Pay | No Stripe.js on the landing page. PCI handled by Stripe |
| Email | ESP (Klaviyo or Kit) through one serverless function | Captures quiz email and the result |
| Hosting | Netlify, Vercel or Cloudflare Pages | Global CDN, HTTP/3, Brotli, immutable cache for hashed assets |
| Media | `astro:assets` → AVIF/WebP with `srcset`; video as AV1 WebM + H.264 MP4 | Smallest format each browser supports |

### 10.2 Loading order
1. **HTML with critical CSS inlined.** Preload the hero poster (AVIF, `fetchpriority="high"`) and **one** display font file.
2. **The hero paints without JavaScript.** The H1 is visible even if JS fails: JS *adds* the animation state. CSS never hides text by default.
3. **After first paint:** load GSAP and SplitText (deferred module) for the hero intro.
4. **On idle** (`requestIdleCallback` / after `load`): Lenis, ScrollTriggers, and the shader chunk if the device tier allows it.
5. **Below the fold:**
   - Images use `loading="lazy" decoding="async"`.
   - Videos use `preload="none"`, play only while on screen, and at most 2 play at once.
   - The shader pauses when off-screen or when the tab is hidden.
6. **Third-party scripts:** only after consent and idle. No tag-manager pile-up. Purchase events are sent from the server via Stripe webhooks, which keeps the page light and the data accurate.

### 10.3 Budgets (enforced in CI with Lighthouse CI)
| Metric | Budget |
|---|---|
| **LCP** (75th percentile, mobile 4G) | **≤ 1.8s** |
| **INP** | **≤ 150ms** |
| **CLS** | **≤ 0.05** |
| Lighthouse mobile performance | ≥ 95 (static build ≥ 98 before motion is added) |
| Critical HTML + CSS | ≤ 50 KB |
| JS before first interaction | ≤ 70 KB gz (shader chunk lazy, ~15 KB) |
| Fonts | ≤ 3 files, ≤ 120 KB total, subset to Latin |
| Hero poster | ≤ 80 KB mobile / ≤ 160 KB desktop |
| Each video loop | ≤ 1.2 MB desktop / ≤ 600 KB mobile (720p) |
| Initial transfer before any scrolling | ≤ 600 KB on mobile |

### 10.4 Stability rules
- **No layout shift (CLS):**
  - Every image and video gets explicit `width`/`height` or `aspect-ratio`.
  - Fallback fonts are tuned (`size-adjust`, `ascent-override`) so swapping to the web font doesn't move text.
  - The sticky bar reserves its space.
  - Nothing is injected above content.
  - A/B variants are chosen on the server, so there's no flicker.
- **Fast response to taps and clicks (INP):**
  - Pointer effects only write CSS variables inside `requestAnimationFrame`.
  - Listeners are passive.
  - No heavy work in click handlers.

---

## 11. Accessibility, SEO and legal

### Accessibility (WCAG 2.2 AA)
- Every colour token is contrast-checked (§7.1).
- Visible 2px ember focus ring with an offset, plus a skip link.
- Semantic landmarks. Exactly one H1, and H2s in order.
- **Quiz:** a `fieldset` / radio group per question; works fully by keyboard; step changes are announced.
- **Before/after slider:** arrow keys move it, with `aria-valuenow`.
- **Accordions:** buttons with `aria-expanded`.
- **Split-text headings** keep their full text for screen readers, so words aren't read letter by letter.
- **Video:** decorative loops are `aria-hidden`; the explainer has captions.
- **Touch targets:** at least 44×44px.
- **Motion:** honours reduced-motion settings, plus the footer toggle.

### SEO
- Title and meta description (§6.0), canonical URL, OG and Twitter cards, sitemap, robots.txt.
- JSON-LD for Organization, Product with three Offers, and FAQPage.
- AggregateRating **only** from real, verifiable reviews.
- Page speed is itself a ranking factor. This page is mostly for paid traffic, so SEO is secondary.

### Legal and compliance
- **Testimonials and results:**
  - Must be real and consented, with typical-results context (FTC Endorsement Guides).
  - Disclose any compensation or free access given to featured members.
  - No invented numbers. Every `[placeholder]` stat must be provable.
- **Auto-renewal:** show price, billing frequency and how to cancel right next to the trial button. Get explicit consent at checkout, and make cancelling easy online (US state laws such as California's ARL require this).
- **Health:** physician disclaimer in the footer, plus a short health screening questionnaire (PAR-Q style) during onboarding.
- **Privacy:** privacy policy, terms, refund policy, and a cookie consent banner if there's EU/UK traffic. The banner defaults to declining non-essential cookies.
- **Trademark:** check **TEMPER** in the fitness classes (USPTO classes 9 and 41) before printing anything.

---

## 12. Analytics and experiments

### Tools
**PostHog**: events, funnels, feature flags and A/B tests, with sampled session replays. Loads after consent. Real-user Core Web Vitals come from the `web-vitals` library.

### Events
- `cta_click{location}`
- `video_play{id}`
- `quiz_start`
- `quiz_step{n, answer}`
- `quiz_complete{program, level}`
- `quiz_email_submit`
- `pricing_toggle{period}`
- `plan_select{tier}`
- `checkout_start{tier, program}`
- `trial_start` / `purchase` (server-side via Stripe webhook)
- `faq_open{q}`
- `section_view{id}`
- `scroll_depth{25|50|75|100}`

### Starting targets
These are hypotheses. Recalibrate after 2 weeks of real traffic.

| Step | Target |
|---|---|
| Visit → quiz start | ≥ 25% |
| Quiz start → complete | ≥ 70% |
| Quiz complete → checkout start | ≥ 35% |
| Visit → trial (warm social traffic) | 3–6% |
| Trial → paid (card required up front) | ≥ 50% |

### Experiment roadmap
Ordered by expected impact. Run one at a time; variants are assigned on the server, so nothing flickers.

1. Hero CTA goes to the quiz vs. straight to pricing
2. H1 variants A / B / C
3. Billing toggle defaults to annual vs. monthly
4. 7-day vs. 14-day trial
5. Price points: $24/$39 vs. $19/$34
6. Full page vs. a short page (Hero → Programs → Results → Pricing → FAQ)

---

## 13. Build sequence

| Phase | What happens | Done when |
|---|---|---|
| **1. Lock & gather** | Confirm name, prices and offer. Run the trademark check. Collect real proof, coach bios and footage | No unknown placeholders remain |
| **2. Wireframes** | Mobile-first grey boxes for all 16 sections, with the real copy in place | The story reads well on a phone, with no visuals |
| **3. Hi-fi design** | Design tokens, components, mobile and desktop comps, storyboards for moments A–M | Every section is designed at 375 / 768 / 1440 |
| **4. Static build** | Astro, every section responsive and accessible, **no animation yet** | Lighthouse ≥ 98 and an accessibility pass |
| **5. Motion pass** | Global motion system first, then each signature moment, with **performance measured after each one** | Budgets in §10.3 still hold |
| **6. Logic** | Quiz mapping, pricing toggle, Stripe Checkout, ESP, consent, analytics | Test purchase → webhook → event recorded end to end |
| **7. QA** | See the checklist below | Zero P1/P2 bugs |
| **8. Launch** | Go live, watch real-user vitals, start experiment #1 | Live before Jan 1; ads run Dec 26 → Jan 11 |

### QA checklist
- **Devices:**
  - iPhone SE and iPhone 16 Pro (Safari)
  - Pixel (Chrome)
  - A low-end Android phone (Moto G class)
  - iPad
  - Mac with Safari, Chrome and Firefox
  - Windows with Chrome and Edge
- **Conditions:** throttled to slow 4G with a 4× CPU slowdown; reduced motion on; Save-Data on; JavaScript disabled (the content must still read).
- **Accessibility:** keyboard-only run, VoiceOver and TalkBack passes, axe audit.
- **Conversion:** every CTA hits the right destination, all 144 quiz combinations (4×4×3×3) map to a program, and trial terms are visible beside every trial button.
- **Content:** proofread, and confirm every stat has a source.

---

## 14. What I'll need from you later
Nothing is needed to start building. These turn the placeholders into a page that converts:

1. **Approval of the name, prices and offer** in §1 and §3, or your changes.
2. **How the programs are delivered:** your own app, a white-label platform, or PDF/Notion. The copy assumes an app.
3. **Real proof:** reviews, member results (with consent), member counts, ratings.
4. **Coaches:** names, photos, credentials.
5. **Footage:** a shoot from the shot list in §9, or approval to use graded stock for v1.
6. **Accounts:** Stripe, an email provider (ESP), a domain, and a hosting choice.
7. **Cohort decision:** will you actually run a "Cohort 01" starting Jan 4? If not, that urgency line comes out.
