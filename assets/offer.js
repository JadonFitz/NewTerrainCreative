/* ══════════════════════════════════════════════════════════════════════
   New Terrain Creative · canonical offer terms
   ──────────────────────────────────────────────────────────────────────
   SINGLE SOURCE OF TRUTH for every scope bound and qualification
   threshold on the site.

   PRICING WITHDRAWN 2 Oct 2026. The rate card is being reworked and the
   site publishes no price while it is: no retainer rate, no Sprint
   price, no add-on rate, no rush fee, no "mid four figures" signal and
   no payroll comparison, which only existed to anchor the prices.
   Monthly deliverable and production-day counts came off the same day,
   because the package scopes are being reworked with the prices and a
   stale count is a promise in the same way a stale price is. The
   figures were deleted from this file rather than hidden on the pages,
   for the reason in the next paragraph. The internal card is
   api/_rates.js, which never reaches a browser. When pricing is
   published again, declare it here first and scripts/check-offer.py
   will let it onto a page.

   What is still a number here is not our price list: the Founding
   Three terms, which sit outside the rate card, the client's own
   ad-spend minimum, and the survey bands the forms ask applicants about.

   PUBLIC TERMS ONLY. Everything here ships to the browser and is
   inspectable whether or not it is rendered, so only figures we are
   willing to publish belong in this file.

   If a number appears in page copy it must match this file. Run
   `scripts/check-offer.py` to verify; it greps every page and fails on a
   figure that is not declared here.

   Loaded by the forms so labels and validation cannot drift from the copy.
   Read by humans before editing any page that mentions money.
   ══════════════════════════════════════════════════════════════════════ */
(function (w) {
  'use strict';

  var OFFER = {

    // ── Founding Three ────────────────────────────────────────────────
    founding: {
      slots: 3,
      applicationsCloseAt: '2027-01-31T23:59:59-08:00',
      // Month one: our service fee is waived. The client still funds media.
      monthOneServiceFee: 0,
      // What the waived month actually covers. Bounded on purpose: the
      // brief forbids anything that reads as unlimited.
      monthOneScope: [
        'One offer and strategy session',
        'One production day on location',
        'One batch of campaign creative, cut, captioned and graded',
        'One revision round on that batch',
        'Campaign build and launch on Meta',
        'Campaign management for the remainder of the first 30 days',
        'One written performance report at the end of the month'
      ],
      monthOneExcludes: [
        'Additional production days',
        'Unlimited revisions or re-edits',
        'Organic posting or community management',
        'Work outside the agreed 30-day scope'
      ],
      // Optional continuation. NOT contractually required, and NOT priced
      // in the copy of the landing page. See continuationDisclosedAt
      // below for where it is disclosed and why that is enough.
      //
      // The figure lives here rather than in api/_rates.js because it is
      // a published term now, not an internal rate. api/_rates.js mirrors
      // it for server-side quoting and scripts/check-offer.py fails if
      // the two ever disagree.
      /* ── application window ─────────────────────────────────────
         REOPENED 29 Dec 2026, Jadon's call: applications close 31 Jan
         2027, 11:59 PM Pacific (PST, so -08:00). A January round, set
         before the 31 Dec 2026 close was reached, so the page never
         showed "Applications closed" in between. Only the date moved;
         price, slots and scope are unchanged. The Founding event in
         iClosed has to stay switched on through January for the round
         to take bookings; the site cannot do that.

         REOPENED 17 Nov 2026, Jadon's call: applications close 31 Dec
         2026, 11:59 PM Pacific (PST, so -08:00). Only the date moved;
         price, slots and scope are unchanged. The Founding event in
         iClosed has to be switched back on for the round to take
         bookings again; the site cannot do that.

         RESTORED 5 Oct 2026: applications close 24 Oct 2026, 11:59 PM
         Pacific. Jadon's call, and a date he will hold: past it the
         page says "Applications closed" and nothing is extended. The
         "N of 3 open" slot counter came off /founding the same day; the
         three-partner framing stays in the copy, the countdown is the
         urgency. founding.html carries the same instant in CLOSE_AT and
         scripts/check-claims.py fails if the two ever differ. The timer
         counts down to this fixed moment for every visitor, never to the
         visitor's own clock.

         WHAT THE DATE CLOSES, added 5 Oct 2026. It is the deadline to
         submit an application, not to finish the sale: anyone who
         applies before it completes the call and the decision after.
         Past it, a late applicant who fits is not turned away and is
         not let into the round either. /strategy-call stops loading the
         Founding event for ?offer=founding-three and loads the Growth
         calendar instead, on the standard engagement with no waived
         month, tagged founding-three-late. The Founding event itself
         has to be switched off in iClosed at the same moment, and the
         ads end with it; the site cannot do either.

         History, kept because the reasoning still applies to any future
         extension:

         REMOVED 22 Sep 2026. There is no date, on purpose.

         applicationsCloseAt was '2026-09-30T23:59:59-07:00', eight days
         out at the point the Founding VSL was being filmed. An ad
         cannot outrun its own deadline: the flight would have carried
         an offer whose close date had passed, while /founding either
         hid the callout or contradicted it.

         The honest answer was that the round was always going to run
         until three partners were signed, and the date would have been
         extended rather than enforced. A deadline you would extend
         anyway teaches people your deadlines do not mean anything, and
         that is a worse trade than the urgency is worth.

         SCARCITY IS NOW THE SLOT COUNT ALONE. slots: 3 is a real
         constraint that closes itself, it is verifiable against how
         many partners exist, and it needs no maintenance.

         If a dated round is ever wanted again, put the field back with
         a date you will actually hold, and never make it relative to
         the visitor's clock: a "7 days" that resets per visitor is the
         fake-urgency pattern and costs more trust than it buys.
         ─────────────────────────────────────────────────────────── */

      continuationRequired: false,
      /* Changed 22 Sep 2026. Was 'application step 2', which stopped
         existing when /apply was parked and Founding started routing
         straight to iClosed. The figure is now disclosed in the required
         terms acknowledgement on the booking form, before anyone picks
         a slot, and spoken aloud in the VSL. Both sit before any
         commitment, which was always the point of the rule. */
      continuationDisclosedAt: 'iClosed booking form, and the VSL',
      continuationMonthly: 5000,
      continuationMonths: 2,
      continuationTotal: 10000,
      // Client-funded, paid directly to the ad platform, never to us.
      minMonthlyAdSpend: 1500,
      geography: 'Los Angeles'
    },

    // ── The 90-Day Production Promise · WITHDRAWN 2 Oct 2026 ──────────
    // Off the site while its terms are reworked. It was written for a
    // structure in which The Anchor was production only and so could not
    // carry it; every retainer now includes paid media management, which
    // removes that reason and leaves the eligibility rule undecided.
    // Rather than publish a promise whose scope is open, no page states
    // one. The last terms are in docs/terms/90-day-production-promise.md,
    // which is NOT attorney-approved and must not be published as-is.
    //
    // It replaced the withdrawn total-views guarantee. Do not reinstate
    // that in any form, and do not bring this back by pasting old copy:
    // decide who it applies to first.
    productionPromise: { published: false },

    // ── Paid retainer ─────────────────────────────────────────────────
    // /grow renders the three packages from publicGuideTiers: name,
    // label and a short summary, with no price and no monthly counts.
    // The volume and production allocation are agreed in the proposal.
    //
    // STRUCTURE, changed 2 Oct 2026. Every retainer is creative plus
    // paid media management plus iteration. There is no production-only
    // tier and no ad management add-on any more: The Anchor used to be
    // both. The tiers differ on creative volume and depth of testing,
    // not on whether we run the campaign. Creative production with no
    // ongoing media management is the Ad Sprint, and only the Ad Sprint.
    //
    // Also 2 Oct 2026. "Posting and scheduling" became "organic
    // distribution of the campaign creative": we post the ads we made,
    // we do not run the client's social presence. Community management
    // left the offer. Longform is Brand Builder only. EXCEPTION, 8 Oct
    // 2026: Brand Builder includes organic social posting on the client's
    // own channels. 14 Oct 2026: Growth Partner gains a weekly posting
    // rhythm on the client's channels too, planned and scheduled from the
    // month's short-form; Brand Builder's difference is the longform and
    // the show. The Anchor still posts nothing of its own. The Brand Builder Pilot
    // (not a tier) also posts on the client's channels, for its one
    // month only: see brandBuilder.pilot below. And the platform
    // is not named in retainer copy: it is paid media, chosen for the
    // audience. The Founding Three scope above still names its platform
    // because that is a defined pilot with its own terms.
    //
    // Also 2 Oct 2026. Every retainer includes funnel, tracking and
    // automation support, "conversion infrastructure" in the headline
    // copy: landing-page flow, lead routing into the CRM, conversion
    // tracking and core automations. It means a STANDARD setup, built
    // and managed inside the engagement. Custom systems work (bespoke
    // integrations, dashboards, multi-step custom funnels) is scoped
    // separately and no page may suggest otherwise. The line is the
    // same on every tier in public; depth per tier is internal.
    retainer: {
      /* 14 Oct 2026, Jadon: outcome-first framing. Each tier leads with
         a headline and subhead (a direction, never a number), and the
         includes below stay word for word as "What's included". */
      companyLine: 'We make video ads that book calls, and we run them.',
      /* No rate and no capacity signal, on purpose. Both were removed
         2 Oct 2026 with the rest of the pricing: the per-tier monthly
         figure, and the single-line signal the homepage engage card and
         /grow's meta description used to carry. Scope and fee are set on
         a strategy call. */
      pricePublished: false,
      minimumTermMonths: 3,
      publicGuideTiers: [
        {
          name: 'The Anchor',
          headline: 'A steady flow of booked calls, with ads made and run for you.',
          subhead: 'Built to lower your cost per booked call, every month.',
          label: 'Creative + paid media',
          /* 14 Oct 2026, Jadon: statics on top of the video. Shown on
             /welcome after payment only; public cards carry no counts. */
          staticAdsPerMonth: 5,
          scope: 'A focused monthly ad creative and paid media system: recurring campaign concepts, production, testing and management under one roof.',
          includes: [
            'A recurring monthly media day',
            'A steady monthly volume of ad creative, built as ad creative',
            'Directed setups, finished with b-roll, sound design and color',
            'Static ads and carousels for paid placements, designed from photos taken on the production day',
            'Organic distribution of the campaign creative',
            'Monthly analytics and creative direction',
            'Paid media management, testing and iteration',
            'Funnel, tracking and automation support: lead routing, conversion tracking and core automations'
          ]
        },
        {
          name: 'Growth Partner',
          headline: 'Become the obvious choice in your market.',
          subhead: 'Video ads that book calls, and a presence that earns trust when buyers look you up.',
          label: 'More volume, deeper testing',
          staticAdsPerMonth: 10,
          scope: 'Higher creative volume, deeper testing and more ambitious campaign concepts, for a business ready to scale what is working.',
          includes: [
            'More shoot time each month than The Anchor',
            'A higher monthly volume of short-form ad creative and variants, cut for Instagram, Facebook, TikTok and YouTube Shorts',
            'Dedicated ad concepts and hook variations, not repurposed brand cuts',
            'Single-image and carousel static ads for paid placements, designed from photos taken on the production days',
            'A Signature Hero Ad every three months, its own directed shoot within the included shoot days',
            'Event, product and brand-identity coverage within the included shoot days',
            'A weekly posting rhythm on your own channels, planned and scheduled from the month\u2019s creative',
            'Paid media setup and weekly management',
            'Funnel, tracking and automation support: lead routing, conversion tracking and core automations',
            'Monthly analytics and creative direction'
          ]
        },
        {
          name: 'Brand Builder',
          headline: 'Your own show, built to bring in clients.',
          subhead: 'It makes you the go-to name, and ads turn that attention into booked calls.',
          label: 'Flagship partnership',
          staticAdsPerMonth: 10,
          scope: 'Our largest production allocation, in Studio or Field, with organic posting, paid media and the conversion setup run for you.',
          /* 8 Oct 2026: Brand Builder runs the client's own channels.
             14 Oct 2026: Growth Partner now has a weekly posting rhythm
             too, so the difference is the longform and the show, and one
             Signature Hero Ad every month against Growth Partner's one
             every three. No counts here: the public cards carry none. */
          includes: [
            'Our largest monthly production allocation',
            'Our highest monthly volume across longform, short-form and ads',
            'Longform in one of two formats, chosen at kickoff: Studio (sit-down and podcast episodes, recorded in batches) or Field (hands-on, vlog-style episodes shot where the work happens, plus sit-downs)',
            'Short-form cut from every episode, hero-ad cutdowns and promotional ad content, and the ads built from the strongest',
            'Static ads and carousels for paid placements, designed from photos taken on the production days',
            'A Signature Hero Ad every month, its own directed shoot within the included shoot days',
            'Organic social posting: we run the channels the content goes out on',
            'Everything in Growth Partner, plus the episodes and a Signature Hero Ad every month',
            'Monthly analytics and creative direction'
          ]
        }
      ]
    },

    /* ── Brand Builder page · the Pilot ───────────────────────────────
       Added 7 Oct 2026 with /brand-builder, on Jadon's instruction.

       THE ONE PUBLISHED PRICE. Pricing is still withdrawn from the site
       (see the note at the top of this file): no retainer rate and no
       Sprint price is declared, and Brand Builder itself is shown on
       /brand-builder with no fee and no monthly counts, like every
       retainer. The Pilot is the exception, on purpose. It is the
       front-end offer a cold visitor can say yes to, and a front-end
       offer with its price hidden is not one.

       The page SELLS THE CALL, not the Pilot: every button books the
       30-minute Story Session, and the Pilot is stated once, with its
       price, as a filter before anyone books. It has no button of its
       own and the offer is presented on the call.

       scripts/check-offer.py lets pilotFee appear on brand-builder.html
       and on the form pages, and nowhere else. The scope lines below are
       what the page states; change them here first.

       Not a retainer and not a tier: one production, one time, with
       organic posting on the client's own channels for that month (8
       Oct 2026). Paid media and the conversion setup are retainer only. The
       90-day gameplan is the client's to keep and to run without us,
       which is the risk reducer. No result is guaranteed.
       ─────────────────────────────────────────────────────────────── */
    brandBuilder: {
      page: '/brand-builder',
      geography: 'Los Angeles',
      /* 13 Oct 2026, Jadon: one Brand Builder, two production formats.
         The Studio Pilot (this object, offer key brand_builder_pilot) is
         the original Pilot, slimmed from 10 episodes and 49 clips: batch
         recorded sit-down episodes are cheap per episode, but ten of them
         cost more to serve than the fee allows. The Field Pilot (below)
         is the second format, for episodes shot on location.

         The ladder rule, both Pilots only: a vlog-style episode can
         become a sit-down, never the other way. The Signature Hero Ad is
         never traded. Clips are stated as one total, never split.
         Anyone who bought the Pilot before 13 Oct keeps what they
         signed. */
      pilot: {
        name: 'Brand Builder Studio Pilot',
        format: 'studio',
        pilotFee: 8500, // was 7500 until 20 Oct 2026 (Jadon)
        oneTime: true,
        noRetainer: true,
        longformEpisodes: 6,
        episodeMinutesMax: 30,
        shortFormClips: 24,
        shootDaysMax: 2,
        scope: [
          '6 sit-down or podcast-style episodes, up to 30 minutes each, recorded in batches across two days',
          '24 short-form clips: the best moments from every episode, plus promotional ad content',
          'One Signature Hero Ad, its own directed shoot',
          'Up to 2 shoot days: the episodes are recorded across both, and the hero ad is shot within them',
          'Organic posting on your own channels for the Pilot month',
          'A 90-day gameplan the client can hire us to run, or run without us'
        ],
        gameplanIsClientsToKeep: true,
        /* 8 Oct 2026, Jadon's decision: the Pilot includes organic
           posting on the client's own channels for the Pilot month.
           Paid media management and the conversion setup (funnel,
           tracking, CRM and automation) are retainer only: they come
           with the Brand Builder retainer, never with the Pilot. */
        /* 8 Oct 2026, Jadon: the Pilot includes one Signature Hero Ad. */
        heroAdIncluded: true,
        organicPostingIncluded: true,
        resultGuaranteed: false
      },
      /* 13 Oct 2026, Jadon: the Field Pilot, offer key
         brand_builder_pilot_field. For founders and makers whose story
         happens on location rather than at a desk: longer, hands-on,
         documentary or vlog-style episodes. Vlog episodes cost more to
         edit than sit-downs (the shooting is about the same), so there are
         fewer of them, and the fee is higher. Final numbers,
         13 Oct 2026: 2 vlogs plus 1 sit-down, up to 3 shoot days. Studio
         is volume, Field is depth. The copy stays
         broad: no single niche. Travel outside the local area, multi-day
         events and extra days are quoted separately.

         Second published price, under the same rule as the Studio Pilot:
         scripts/check-offer.py lets fieldPilotFee onto the two Brand
         Builder pages and /about only. The page still sells the Story
         Session, never the Pilot.

         TODO: the Stripe Payment Link for the Field Pilot does not exist
         yet. Nothing on the site links checkout for either Pilot, and
         nothing should: the offer is made on the call. */
      fieldPilot: {
        name: 'Brand Builder Field Pilot',
        format: 'field',
        fieldPilotFee: 9500, // was 8500 until 20 Oct 2026 (Jadon)
        oneTime: true,
        noRetainer: true,
        // 16 Oct 2026, Jadon: 4 episodes (3 vlog-style, 1 sit-down), same 3 shoot days.
        longformEpisodes: 4,
        vlogEpisodesMax: 3,
        vlogMinutes: [15, 25],
        episodeMinutesMax: 30,
        shortFormClips: 30,
        shootDaysMax: 3,
        scope: [
          '4 episodes: 3 hands-on, vlog-style episodes of 15 to 25 minutes, shot where the work happens, and 1 sit-down or podcast-style',
          '30 short-form clips: podcast and sit-down cuts, episode moments, event and shoot-day highlights, and promotional ad content',
          'One Signature Hero Ad, its own directed shoot',
          'Up to 3 shoot days: the vlog days and the hero ad day, with the sit-down recorded on a vlog day',
          'Organic posting on your own channels for the Pilot month',
          'A 90-day gameplan the client can hire us to run, or run without us'
        ],
        quotedSeparately: ['travel outside the local area', 'multi-day events', 'extra shoot days'],
        /* 15 Oct 2026, Jadon: no add-on prices in any order form; extras are
           quoted on request. Was: extra shoot days, event days and edits sold at set rates
           from the add-on card in the Field Pilot order form
           (ntc-speed-to-lead). No add-on price is published here. */
        addOnsAtSetRates: true,
        gameplanIsClientsToKeep: true,
        heroAdIncluded: true,
        organicPostingIncluded: true,
        resultGuaranteed: false
      },
      /* 13 Oct 2026, Jadon: Brand Builder: Studio and Brand Builder: Field
         (offer keys still say monthly; client-facing names never do), the Pilot as a
         recurring plan with no paid media. Offer keys
         brand_builder_monthly_studio and brand_builder_monthly_field.
         The one production-only plan: no paid media management, no
         funnel, tracking, CRM or automation work, and no 90-day gameplan
         (that is the Pilot's). Adding paid media means moving up to the
         Brand Builder series at its standard fee, never adding ads here.

         NO PRICE IS DECLARED HERE, on purpose. Monthly is a retainer and
         retainer pricing is withdrawn from the site, so this object
         carries scope only and scripts/check-offer.py keeps any monthly
         figure off every page. The pages mention Monthly in one line
         under the series, with no price. Scope matches the Pilot of the
         same format, every month. */
      /* 13 Oct 2026, Jadon: Brand Builder: Premium (offer key
         brand_builder, the series with paid media) in two formats, the
         client choosing at kickoff. Replaces 10 episodes, 48 clips and 2
         to 4 days. 14 Oct 2026: Studio 10 episodes, Field 6 (2 vlogs and 4
         sit-downs), one Signature Hero Ad a month (was 2). 15 Oct 2026:
         Field 7 (3 vlogs and 4 sit-downs), up to 5 shoot days, so it stays
         ahead of Brand Builder: Field. 21 Oct 2026, Jadon: Field 10 (3 vlogs
         and 7 sit-downs), the same 10 episodes as Studio, same 5 shoot days. Never fewer than 6 episodes a month. Counts live here for the /welcome page, which a client
         sees after paying. The public pages keep the series unpriced and
         uncounted, like every retainer: they read publicGuideTiers
         'Brand Builder', not this object. Existing signed series clients
         keep their signed scope. */
      premium: {
        heroAdsPerMonth: 1,
        studio: {
          name: 'Brand Builder: Premium · Studio',
          longformEpisodes: 10,
          shortFormClips: 40,
          shootDaysMax: 3,
          summary: '10 sit-down or podcast episodes a month (up to 30 minutes), 40 short-form clips (episode cuts, hero-ad cutdowns and promotional ad content), 1 Signature Hero Ad, up to 3 shoot days (2 recording days and a hero ad day)'
        },
        field: {
          name: 'Brand Builder: Premium · Field',
          longformEpisodes: 10,
          vlogEpisodes: 3,
          shortFormClips: 40,
          shootDaysMax: 5,
          summary: '10 episodes a month (3 vlog-style episodes of 15 to 25 minutes and 7 sit-downs), 40 short-form clips (podcast and sit-down cuts, episode moments, event and shoot-day highlights, hero-ad cutdowns and promotional ad content), 1 Signature Hero Ad, up to 5 shoot days (3 vlog days, a sit-down day and a hero ad day)'
        }
      },
      monthlyPlans: {
        noPaidMedia: true,
        minimumMonths: 3,
        noticeDays: 30,
        gameplanIncluded: false,
        heroAdEveryMonths: 3,
        studio: {
          name: 'Brand Builder: Studio',
          format: 'studio',
          longformEpisodes: 6,
          shortFormClips: 24,
          shootDaysMax: 2,
          scope: [
            '6 sit-down or podcast-style episodes a month, up to 30 minutes each, recorded in batches across two days',
            '24 short-form clips a month: the best moments from every episode, plus promotional ad content',
            'One Signature Hero Ad every three months, its own directed shoot',
            'Up to 2 shoot days a month for the episodes, recorded across both, plus the hero ad day in hero months',
            'Organic posting on your own channels every month'
          ]
        },
        field: {
          name: 'Brand Builder: Field',
          format: 'field',
          // 15 Oct 2026, Jadon: a weekly episode, one more vlog than the Field Pilot.
          longformEpisodes: 4,
          vlogEpisodesMax: 3,
          shortFormClips: 30,
          shootDaysMax: 3,
          scope: [
            '4 episodes a month, one a week: 3 hands-on, vlog-style episodes of 15 to 25 minutes, shot where the work happens, and 1 sit-down or podcast-style',
            '30 short-form clips a month: podcast and sit-down cuts, episode moments, event and shoot-day highlights, and promotional ad content',
            'One Signature Hero Ad every three months, its own directed shoot',
            'Up to 3 shoot days a month: the vlog days, with the sit-down recorded on a vlog day, plus the hero ad day in hero months',
            'Organic posting on your own channels every month'
          ],
          quotedSeparately: ['travel outside the local area', 'multi-day events', 'extra shoot days'],
          addOnsAtSetRates: true
        }
      }
    },

    /* ── 5-Day Trial · first niche, pest control ──────────────────────
       Added 12 Oct 2026 from the trial brief. /pest-control-trial.

       TERMS CONFIRMED 12 Oct 2026 (Jadon): $1,500 rather than the brief's
       $1,247, which read as a course launch; 6 video ads and 4 statics;
       Los Angeles and Tampa first; the fee credited to a first Anchor
       month started within 14 days; 4 slots a month.

       LIVE 12 Oct 2026, once the iClosed trial event, the Stripe link
       and the order form existed in ntc-speed-to-lead. Indexed and in
       the sitemap, still linked from no other page: pest control only.

       Positioned as a pilot program, not a deal: structured, limited,
       a professional intake. The trial is the audition for the Anchor
       and the number that matters is the upgrade rate, not trial revenue.
       It is offered to pest control only: the four priority industries'
       front end is the Ad Sprint, which the trial must not undercut.

       The second published price, after the Brand Builder Pilot, and
       the same reasoning: a front-end offer with its price hidden is not
       one. scripts/check-offer.py lets trialFee onto the trial page and
       nowhere else.

       Template for the next niche: swap the trade, the problem
       paragraph, the intake examples and the "not for" line. These
       mechanics stay identical.
       ─────────────────────────────────────────────────────────────── */
    trial: {
      page: '/pest-control-trial',
      niche: 'Pest control',
      geography: ['Los Angeles', 'Tampa'],
      termsConfirmed: true,
      live: true,
      /* Wired 12 Oct 2026 in ntc-speed-to-lead. The button books a call,
         not checkout: /strategy-call?offer=pest-control-trial loads this
         iClosed event. The Stripe link appears on ONE page only,
         /call-booked?offer=pest-control-trial, which iClosed shows after
         a qualified booking (13 Oct 2026, reserveOnConfirmation below):
         someone who is ready can reserve before the call. Everyone else
         gets it from the agent after the call. It never appears on the
         trial page or /strategy-call, which anyone can reach unqualified.
         scripts/check-offer.py fails if the link on /call-booked differs
         from this one or turns up on any other page. Its redirect lands on
         /welcome?plan=trial, and payments carry offer_key
         trial_pest_control. */
      iclosedUrl: 'https://app.iclosed.io/e/NewTerrain/pest-control-trial',
      stripePaymentLink: 'https://buy.stripe.com/00w28qgCW1v1gMM6Bu1RC0q',
      reserveOnConfirmation: true,
      offerKey: 'trial_pest_control',
      welcomePlan: 'trial',
      days: 5,
      trialFee: 1500,
      oneTime: true,
      isDeposit: false,
      noRetainer: true,
      noShootDay: true,
      videoAds: 6,
      statics: 4,
      // Client-funded, paid to the platform, never to us. For the test,
      // not monthly.
      minTestAdSpend: 500,
      // Stated on the page, not in fine print. Either one qualifies.
      intakeMinimum: {
        videoMinutes: 10,
        photos: 20,
        plus: 'the offer: service area, recurring plans, price point'
      },
      intakeFallback: 'A one-hour remote recording session on our shot list',
      // No landing page or CRM is required, and none is built in the
      // trial: that is scope creep and the margin. The ads point at a
      // native Meta destination, picked from the client's answer to "if a
      // homeowner messages you today, who responds and how fast?". Fast
      // responders get click-to-message, everyone else instant lead forms.
      // A website that loses the clicks is day-5 material for the Anchor.
      adDestination: ['click-to-message', 'instant lead form'],
      landingPageIncluded: false,
      // The five days start once footage and ad account access are in.
      clockStartsOnIntake: true,
      // What we guarantee is the work, not a result. If we do not deliver
      // the edit and launch by day 5, the fee is refunded. Excluded: the
      // client's own delays and Meta's ad review, which we do not control.
      workGuaranteed: true,
      refundIfNotDelivered: true,
      resultGuaranteed: false,
      // After day 5 the ads keep running, unmanaged, in the client's own
      // account unless they upgrade. Said on the day-5 call, every time:
      // an ad spending their money without them knowing is the fastest
      // way to lose the trust the trial exists to build.
      afterDay5: 'ads keep running unmanaged in the client account; told on the call',
      // Same mechanics as the Sprint credit in the Handbook. One per
      // client, no cash value, does not shorten the 3-month minimum.
      anchorCredit: { creditsFee: true, windowDays: 14 },
      // AI is used for cutting, captions, motion graphics, statics,
      // voiceover and generic illustrative b-roll. Never for imagery
      // that passes as the client's real operation.
      aiNever: [
        "the client's name or logo on generated imagery of a real-looking operation",
        'generated technicians presented as their team',
        'generated before and afters',
        'invented reviews'
      ],
      monthlySlots: 4
    },

    // ── One-time products ─────────────────────────────────────────────
    products: {
      /* Sprint packages are sold on OUTPUT, not on hours. No shoot
         duration is published for either, deliberately.

         A simple Sprint is often done in about two hours; saying
         "half-day" or "full day" would commit us to a block we do not
         need and would read as the deliverable rather than the ads. If a
         project genuinely needs a long directed day, that is Signature
         Work and priced as a project.

         This replaced a duration split that was briefly specified and
         then withdrawn. Before that, index.html and sprint.html had
         drifted apart, one saying half-day for The Eight and the other a
         full day, because duration lived only in page copy and nothing
         checked it. scripts/check-claims.py now fails if a duration
         claim appears on /sprint at all.

         The ladder still reads correctly without hours, because the
         packages differ on what you walk away with: 15 video ads and 10
         statics, then 30 and 20, one time or monthly; then a monthly
         volume on the retainers.

         No price on any of them since 2 Oct 2026. The Sprint is still
         fixed price; the figure is quoted on the fit call.

         20 Oct 2026, Jadon: /next-step (the bridge page for leads under a
         booking form's floor) sells the Sprint straight through these
         Stripe Payment Links, no call. Checkout shows the price; the page
         does not. scripts/check-offer.py lets these links onto
         next-step.html only, and fails if the page carries another.

         21 Oct 2026, Jadon: a third tier, The Thirty, 30 creatives. It
         is also the content-only option when a client's own agency runs
         the media: a client can buy a Sprint each month, each one a
         separate one-time purchase. (Superseded below: monthly
         billing now exists.)

         21 Oct 2026, Jadon: The Thirty is live for purchase, with Front
         of the Line, and its Stripe Payment Link is set below.

         21 Oct 2026, Jadon: every Sprint can be bought one time or
         monthly; neither is mandatory. stripePaymentLink is the one-time
         checkout, stripePaymentLinkMonthly the monthly one, at the same
         price per month. The client picks. Front of the Line stays a
         one-time add-on: there is no monthly Front of the Line link.
         Front of the Line links are not kept in this file (the agent's
         payment_links table holds them). check-offer.py lets the
         Sprint links onto next-step.html only, and requires all of them
         there.

         2 Nov 2026, Jadon: The Eight retired. Two Sprints: The Fifteen
         and The Thirty. Both now include static ads. creatives counts the
         video ads, vsl how many of those are long-form VSL cuts, statics
         the single-image and carousel ads on top. New prices, so new
         Payment Links; four links now, not six. Still no price on any
         page.

         2 Nov 2026, Jadon: Front of the Line differs by tier. The Fifteen
         is the whole Sprint inside frontOfLineDays. The Thirty is a
         priority shoot date plus the first frontOfLineFirstAds video ads
         inside frontOfLineFirstAdsDays, the rest by frontOfLineRestByDay.
         Never a 14-day promise on all of The Thirty; scripts/check-claims.py
         holds /sprint and /welcome to this. */
      adSprintFifteen: { name: 'The Fifteen', creatives: 15, statics: 10, vsl: 1,
                         frontOfLineDays: 14,
                         stripePaymentLink:        'https://buy.stripe.com/00waEW4UeflR1RS4tm1RC0P',
                         stripePaymentLinkMonthly: 'https://buy.stripe.com/8x29ASbiC5Lh0NOf801RC0O' },
      adSprintThirty:  { name: 'The Thirty',  creatives: 30, statics: 20, vsl: 2,
                         frontOfLineFirstAds: 15, frontOfLineFirstAdsDays: 14, frontOfLineRestByDay: 21,
                         stripePaymentLink:        'https://buy.stripe.com/cNi9ASfyS4HdeEE2le1RC0M',
                         stripePaymentLinkMonthly: 'https://buy.stripe.com/dRm4gy3QaehN2VWbVO1RC0N' },
      leadFoundation:  { name: 'Lead Foundation' }
    },

    /* ── Ad Sprint · what reduces the buyer's risk ───────────────────
       NOT a guarantee, a refund, or a remedy. These are properties the
       engagement already has, written down so the page can only state
       what is true.

       Recorded 14 Sep 2026 on instruction. Client asset ownership was
       not previously encoded anywhere; /growth-guide already states the
       same principle for the ad account, pixel and data.

       The withdrawn "next shoot day is free" guarantee must not return
       in any form. See neverClaim below.
       ─────────────────────────────────────────────────────────────── */
    adSprintTerms: {
      fixedScope: true,          // The Fifteen or The Thirty, agreed before the shoot
      fixedPrice: true,          // the price does not move with the day
      noRetainer: true,          // not a retainer. 21 Oct 2026: bought one time
                                 // or monthly, the client's choice; neither is required
      clientOwnsAssets: true,    // footage and every cut
      campaignManagementIncluded: false,
      resultGuaranteed: false
    },

    /* ── Founding Three · what reduces the applicant's risk ──────────
       The waived fee and the optional continuation ARE the risk
       reversal. Nothing is added on top: no free production promise, no
       performance guarantee, no refund, no open-ended remedy.

       continuationPricePublicOnFoundingPage is false on purpose, and
       stays false. The continuation figure (continuationMonthly, $5,000
       since Oct 2026, previously $3,500) must not appear in the COPY of
       /founding.

       What that rule is protecting has not changed: nobody should meet
       the continuation price before they understand what the waived
       month actually is. It is a reason to keep it out of the page's
       running text, not a reason to hide it. It is disclosed in the
       required terms acknowledgement on the iClosed booking form and
       spoken in the VSL, both before any commitment.

       SO: if the VSL is ever embedded on /founding, the page will state
       the figure aloud while this flag says it must not appear. That is
       fine and it is deliberate. The flag governs the written copy,
       where a number with no context reads as a price list. A figure
       inside a two-minute explanation is the context. Do not "fix" the
       mismatch by muting the VSL or by adding the price to the copy.
       ─────────────────────────────────────────────────────────────── */
    foundingRiskReversal: {
      serviceFeeWaivedMonthOne: true,
      continuationOptional: true,
      continuationPricePublicOnFoundingPage: false,
      clientFundsOwnAdSpend: true,
      acceptanceGuaranteed: false,
      resultGuaranteed: false
    },

    /* ── Boutique, by design ──────────────────────────────────────────
       Added 26 Sep 2026. Positioning decision: we say we are small on
       purpose rather than hide it. Akoola sells scale, the content farms
       sell volume; nobody in the lane sells a small roster as the reason
       to buy. Until we scale, if we decide to, this is how we run.

       Two rules for any copy that uses it. By design, never by default:
       "a handful of clients at a time, on purpose", never "we are a
       small business". And always paired with a mechanism from the list
       below, or it is fluff.

       maxActiveRetainers is null on purpose. A number is stronger, but
       only one we will hold; a cap we would quietly raise teaches people
       our caps mean nothing (see the removed application deadline above).
       Set it when there is a real ceiling, and print it then.
       ─────────────────────────────────────────────────────────────── */
    boutique: {
      byDesign: true,
      maxActiveRetainers: null,
      directAccess: ['Jadon Cal Fitzpatrick', 'Meghan Carrasquillo'],
      accountManager: false,
      // Mechanisms that are true today. Add to this list before claiming
      // anything new in copy.
      mechanisms: [
        'The person who plans the shoot is the person who shoots and cuts it',
        'Clients talk to the founder and the creative strategist directly',
        'The Angle Call before any Sprint shoot',
        'Monthly analytics and creative direction on every retainer',
        'Paid media management on every retainer'
      ]
    },

    // ── Priority industries ───────────────────────────────────────────
    // Used to build the application's industry field. "Other" is accepted
    // but flagged as non-priority rather than hidden.
    industries: [
      'Health and wellness',
      'Law firm',
      'Dental practice',
      'Construction or contracting'
    ],
    // What an applicant sees. "Non-priority" is how we talk internally
    // and there is no reason to say it to someone's face; the server
    // normalises anything outside the four to 'Other' for reporting.
    otherIndustryLabel: 'Something else',

    // ── Qualification bands ───────────────────────────────────────────
    // Boundaries for the "what do you spend on ads today" question. These
    // describe the applicant's spend, not our pricing, but they live here
    // so the form and the consistency check agree on them.
    adSpendBands: [1500, 5000],

    // Boundaries for "what can you invest monthly in production and
    // campaign work" on the strategy call form. Set so an applicant can
    // self-select without us publishing a rate card.
    budgetBands: [2500, 5000, 10000],

    // Founding Three asks for a 90-DAY total, not a monthly figure, so it
    // needs its own bands. Do not conflate the two: budgetBands above is
    // monthly and belongs to the strategy call.
    //
    // Anchored on the real floor. $1,500 a month of media across three
    // months is $4,500, so a band under that is someone telling us the
    // month-one requirement will be a struggle even if they ticked yes.
    founding90DayBudgetBands: [4500, 10000, 25000],

    // Signature Work is project priced, not monthly, so its bands are
    // whole-project totals and sit an order of magnitude away from the
    // retainer's. Do not reuse budgetBands here: a $10,000 month and a
    // $10,000 film are not the same conversation.
    projectBudgetBands: [10000, 25000, 50000],

    // The project form on /next-step (was /production-inquiry), where the
    // booking forms send anyone under their floor. One-off project totals, the
    // visitor's budget and not our price. Declared here so check-offer.py
    // can trace the figures that page shows.
    productionInquiryBudgetBands: [3000, 5000, 10000],

    // /breakdown, the free show or ad breakdown. The visitor's own annual
    // revenue and what they already spend a month on creative and ads
    // services, never our price. The page shows them as $1M, $5K and so
    // on; the keys it posts to the agent are under_1m, 5k_10k and so on.
    breakdownRevenueBands: [1000000, 2000000, 5000000, 10000000],
    breakdownInvestmentBands: [5000, 10000],
    projectTypes: [
      // First, because /sprint routes here and an Ad Sprint is the most
      // common single thing this form is asked for.
      'Ad Sprint',
      'Commercial',
      'Documentary or brand film',
      'Podcast build-out',
      'Event or summit coverage',
      'Something else'
    ],

    /* ── paid landing pages · offer identifiers ─────────────────────
       Maps the ?offer= slug a CTA carries into the canonical id used on
       the Meta conversion and in funnel_events.metadata.

       An allowlist, not a passthrough. The value reaches Meta custom
       data and our own event store, so an arbitrary query string must
       never become an offer name: that would let anyone invent
       conversions in the reporting. Anything unrecognised falls back to
       the page's own default.

       Deliberately NOT stored as a new column on leads. First-touch
       landing_page already separates these funnels for ad traffic and is
       persisted by both handlers, so the identifier only needs to ride
       on the event. No schema change.
       ─────────────────────────────────────────────────────────────── */
    paidOffers: {
      // Retired page. The slug stays so a live ad still carrying it keeps
      // its offer identifier; /production-media now redirects to /grow.
      'production-media': 'production_media',
      'ad-sprint':        'ad_sprint',
      // /brand-builder. One CTA, the Story Session, so one identifier.
      'brand-builder':    'brand_builder',
      // /pest-control-trial. Its own iClosed event, the 5-Day Trial Call.
      'pest-control-trial': 'trial_pest_control'
    },

    // ── Things we do not say ──────────────────────────────────────────
    // Kept here so the constraint is visible next to the numbers.
    neverClaim: [
      'guaranteed leads, revenue or ROAS',
      'a Founding Partner is a paying retainer client',
      'months two and three are required',
      // Added 22 Sep 2026 with the removal of applicationsCloseAt, kept
      // when the date came back on 5 Oct 2026: 24 Oct 2026 is held, not
      // extended. Past it the page says closed.
      'a closing date for applications that we would extend anyway',
      // Added 5 Oct 2026 with the countdown. The counter is gone, and a
      // made-up "N of 3 taken" must not come back in copy or ads.
      'how many of the three places are taken',
      'the free month is unlimited',
      'results, testimonials or logos we do not have',
      // Withdrawn 13 Sep 2026. It was unbounded, its benchmark was
      // undefined, and it stacked on the Founding waived month. It must
      // not come back in any wording.
      'a free shoot day if the creative does not beat your baseline',
      // Added 26 Sep 2026 with the boutique block.
      'a client cap we would raise quietly, or a review cadence a tier does not include',
      // Added 2 Oct 2026 with the withdrawal of published pricing.
      'a price, a starting-from figure or a payroll comparison, on any page, until pricing is published again',
      'a monthly deliverable or production-day count on a retainer, until the package scopes are published again',
      'a production-only retainer, or ad management as an optional add-on to one',
      'full organic social management or community management as part of a retainer',
      'unlimited or custom systems development as part of a retainer',
      'the 90-Day Production Promise, on any page, until its terms and eligibility are decided',
      // Added 12 Oct 2026 with the trial.
      'leads, booked jobs or "more jobs" from the 5-day trial',
      'the 5-day trial to anyone outside pest control, or as cheaper than the Ad Sprint'
    ]
  };

  // Convenience formatters so page copy and form labels agree.
  OFFER.fmt = function (n) {
    return '$' + Number(n).toLocaleString('en-US');
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = OFFER;
  if (w) w.NTC_OFFER = OFFER;
})(typeof window !== 'undefined' ? window : null);
