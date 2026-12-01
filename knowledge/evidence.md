# Tara evidence base

The coach reads this file before giving training advice. A daily research run adds new studies here.
Only studies that pass the rules below may change a default. Everything else is logged as "watch".

## Rules for accepting evidence

| Grade | What qualifies | What it can do |
|---|---|---|
| A | Systematic review or meta-analysis of RCTs (5+ studies), or a position stand from ACSM, ISSN, NSCA, WHO | Change a default in the program |
| B | Peer-reviewed RCT with 10+ participants per group (20+ total), 6+ weeks for strength or muscle outcomes (8+ preferred), direct outcome measure (1RM, ultrasound, MRI, DXA) | Change a default only if a second B study or an A source agrees |
| C | Smaller or shorter studies, acute single-session studies, untrained-only samples when applying to trained lifters, preprints, case reports, expert opinion | Log as "watch". Never changes the program |

Red flags that drop a study one grade: no control group, undisclosed industry funding, surrogate outcomes only, high dropout (over 20%), results not matching the abstract.

## Current defaults and their grade

| Topic | Default | Grade | Source |
|---|---|---|---|
| Weekly volume | About 10 hard sets per muscle per week, 10-20 for more growth | A | Schoenfeld 2017 meta-analysis; Pelland 2024-25 meta-regressions |
| Frequency | Each muscle at least 2x per week | A | ACSM position stand |
| Proximity to failure | 0-3 RIR for hypertrophy; failure not required | A | Grgic 2022 meta-analysis |
| Load range for hypertrophy | 5-30 reps when sets are close to failure | A | Low vs high load meta-analyses (Schoenfeld; Grgic 2020) |
| Strength | Heavier loads (80%+ 1RM) needed to maximize 1RM | A | ACSM position stand |
| Rest | Over 60 s helps hypertrophy slightly; 2-3 min on big lifts | A | Singer 2024 Bayesian meta-analysis |
| Concurrent training | Cardio does not meaningfully hurt hypertrophy or max strength; may blunt power | A | Schumann 2022; Huiberts 2024 meta-analyses |
| Protein | 1.6-2.2 g/kg/day for muscle gain | A | ISSN position stand (Jager 2017); Morton 2018 meta-analysis |
| Creatine | 3-5 g/day monohydrate | A | ISSN position stand (Kreider 2017) |
| Deload | About 1 week of reduced volume every 4-8 weeks | C | Bell 2023 Delphi consensus (expert agreement, not trials) |
| Skill progressions | Ladder steps by hold time and clean reps | C | Coaching practice |
| Load adjustment | Autoregulate from the last set's reps and RIR (what the app does) instead of fixed percentages; both work equally well for strength | A | Hickmott 2022 meta-analysis (15 studies) |
| RIR reading | Lifters under-call their reserve by about 1 rep, more when far from failure, so the app reads a reported RIR of 3+ as one rep more and trusts sets near failure most | A | Halperin 2022 meta-analysis (12 studies, 414 people) |
| Bodyweight pressing | Progressive push-up variations build strength and muscle like bench press when loads match (information only, does not change the plan) | C | Kikuchi & Nakazato 2017; Kotarsky 2018; Calatayud 2015 (small or short RCTs that agree) |
| Static holds | Holds build strength mostly near the trained angle; long muscle lengths grow more muscle; tendons need hard (70%+) holds | A | Oranchuk 2019 systematic review (26 studies) |

## Research log

New entries go at the top, newest first, one row per study.

| Date checked | Study | Design, n, duration, population | Finding | Grade | Action |
|---|---|---|---|---|---|
| 2026-12-01 | [Zhang, Wang & Huang 2026, Protein supplementation and resistance training-induced strength gains in young adults: a meta-analysis, Front Nutr 13:1946052 (13 Oct 2026)](https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2026.1946052/full) | Meta-analysis of RCTs (PROSPERO CRD42024534481), 23 RCTs, n=611 healthy adults under 45 (mean 25 y, mostly men, mixed training status), 6-36 weeks. Academic funding, no COI declared | Protein supplements on top of lifting added about +2.6 kg bench 1RM (95% CI 0.8 to 4.5) and +7.4 kg squat 1RM (2.2 to 12.7); very high heterogeneity (I² about 93%) and habitual protein intake not reported | A (meta-analysis of 5+ RCTs; caveat: I² 93%, no dose-response, baseline diet unknown) | No change. Agrees with the protein default (1.6-2.2 g/kg/day, A). A shake is a convenient way to reach the daily target, not an extra on top of it |
| 2026-12-01 | [Arora, Belavy et al. 2026, Optimal exercise dose in adults with chronic low back pain disorders: SR with dose-response network meta-analysis, Br J Sports Med 111988 (online 24 Sep 2026; PMID 42785965)](https://research-information.bris.ac.uk/en/publications/dd8c882d-d48a-4689-92b5-706761422000) | Dose-response network meta-analysis, 239 RCTs, adults with chronic (mostly non-specific) low back pain | Best predicted dose: about 3-4 sessions/week of 25-30 min for 8-13 weeks for short-term pain and disability; most doses overlap, so no single optimal dose. 84% of trials high risk of bias, GRADE very low to low | A by design (meta-analysis of RCTs), but low-certainty evidence and a clinical LBP population, not healthy lifters | No change (no low-back default exists). Coach note: if Youssef's back flares, regular exercise 3-4x/week of about 30 min is the best-supported approach; the exact dose matters less than staying consistent |
| 2026-11-29 | [Hickmott et al. 2022, Load and volume autoregulation: SR/MA, Sports Med Open 8:9](https://pubmed.ncbi.nlm.nih.gov/35038063/) | Meta-analysis, 15 studies, trained lifters | RIR-based or velocity-based load setting gave the same 1RM gains as percentage plans | A | Kept: the app sets the next load from reps and RIR (new default row) |
| 2026-11-29 | [Halperin et al. 2022, Accuracy in predicting repetitions to failure, Sports Med 52:377](https://pubmed.ncbi.nlm.nih.gov/34542869/) | Scoping review + meta-analysis, 12 studies, 414 people | People under-predict reps left by about 0.95; accuracy is better close to failure and in later sets | A | Changed: suggestion engine reads a reported RIR of 3+ as one more |
| 2026-11-29 | [Oranchuk et al. 2019, Isometric training and long-term adaptations, Scand J Med Sci Sports 29:484](https://pubmed.ncbi.nlm.nih.gov/30580468/) | Systematic review, 26 studies, 3+ weeks | Isometric strength is angle-specific; long-length holds give more growth; 70%+ intensity needed for tendon change | A | Changed: skill holds get a "full range" accessory note and a hold-progression rule (+2-3 s per session) |
| 2026-11-29 | [Kotarsky et al. 2018, Progressive calisthenic push-up training, J Strength Cond Res 32:651](https://pubmed.ncbi.nlm.nih.gov/29466268/) | RCT, 23 moderately trained men, 4 weeks | Push-up progressions raised bench 1RM like bench training | C (4 weeks) | Watch; supports bodyweight swaps |
| 2026-11-29 | [Kikuchi & Nakazato 2017, Low-load bench press and push-up, J Exerc Sci Fit 15:37](https://pubmed.ncbi.nlm.nih.gov/29541130/) | RCT, 18 men, 8 weeks | Push-ups matched to 40% 1RM bench gave similar muscle and strength gains | C (9 per group) | Watch; agrees with Kotarsky and Calatayud |
| 2026-11-29 | [Almeida, Brito et al. 2026, Creatine Supplementation Across Health and Performance Outcomes: An Umbrella Review of SRs and Meta-Analyses, Nutrients 18(22):3776, 13 Nov 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13806941/) | Umbrella review (PROSPERO-registered), 45 SR/MAs covering 395 primary studies; mostly healthy active adults, plus older adults and clinical groups. AMSTAR-2: 0 high, 3 moderate, 42 low or critically low. Funding: CAPES scholarships, no industry funding, no COI declared | Creatine plus resistance training adds about 0.8-1.4 kg lean mass (part may be water) and small strength gains (e.g. squat about +5.6 kg); typical effective dose 3-5 g/day, loading optional; dose was not a consistent moderator | A (umbrella of meta-analyses; note that most included reviews are low quality and lean-mass measures can't separate muscle from water) | No change. Confirms the creatine default (3-5 g/day monohydrate, ISSN, A). Treat creatine as an add-on to training, not a muscle builder by itself |
| 2026-11-28 | [Boutagy & McKean 2026, Resistance Training Frequency and Muscle Hypertrophy: SR/MA of volume-equated trials (medRxiv preprint v4, 21 Nov 2026)](https://www.medrxiv.org/content/10.64898/2026.10.07.26365015v4.full.pdf) | Systematic review + meta-analysis, 16 trials, n=380, 6-12 wk, mixed trained/untrained men, older and postmenopausal women; mostly ultrasound muscle thickness | At equal weekly volume, 1 vs 2 vs 3 sessions/week made no detectable difference in hypertrophy (g = -0.06, 95% CI -0.24 to 0.13); GRADE certainty low to very low | C (preprint, not peer reviewed; not preregistered; single-reviewer extraction; some indirect outcomes) | Watch. No change. Agrees that frequency mostly matters as a way to spread volume; keep "each muscle 2x/week" default (ACSM, A) |
| 2026-11-28 | [Tsartsapakis 2026, Resistance Training for Hypertrophy in Trained Populations: Narrative Review and Fatigue-Management Framework, J Funct Morphol Kinesiol 11(4):454](https://pmc.ncbi.nlm.nih.gov/articles/PMC13797723/) | Narrative (non-systematic) review, 32 studies, resistance-trained adults; no pooling or risk-of-bias assessment | Suggests 12-20 weekly sets per muscle and 1-3 RIR (or 25-40% velocity loss) as a starting range for trained lifters | C (narrative review, expert-derived rules) | Watch. No change. Consistent with current volume (10-20 sets) and RIR (0-3) defaults |
