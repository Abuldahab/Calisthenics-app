# Rank Up: Fitness RPG — Full Reverse-Engineering Teardown

**App:** Rank Up: Fitness RPG
**Package:** `app.rankupfit` (Google Play)
**Tagline:** "Level up in real life."
**Price:** Free, with Premium (event codes today; subscriptions "coming soon")
**Document type:** Reverse-engineering / product teardown — every screen, system and number that could be observed, reconstructed from the outside.
**Date:** 29 November 2026

---

## 1. Sources & method

This teardown is built from three sources, merged:

1. **A full screen recording of the real app in use** (2 min 11 s, 1080×2340, recorded 29 Nov 2026 on the account `youssef.abuldahab`). Every screen in section 5 comes from this recording; screenshots are embedded next to each screen.
2. **The official Google Play listing** (`app.rankupfit`) — feature list, Premium description, class definitions.
3. **A comparable competitor walkthrough** — the "Leap Arena" (Leap) TikTok walkthrough video — used in section 9 as the structural reference and comparison point, as requested.

Anything marked **[observed]** was seen on screen. Anything marked **[inferred]** is a reconstruction from observed numbers/behaviour. Anything marked **[not observed]** exists per the store listing but did not appear in the recording.

---

## 2. What the app is (one paragraph)

Rank Up turns real training into a role-playing game. Every logged set, run, walk and day of showing up earns **EXP** and **gold**. Training is divided into **five RPG classes**, each with its own rank ladder (Bronze → Diamond). Around that core sit daily quests, streaks, a weekly challenge, monthly leaderboards, guilds, a social feed, achievements, a gold **Market**, and a Premium tier whose main product is a 3-month AI-generated training + nutrition plan. The design language is black-and-gold, medal-and-quest fantasy, applied to a conventional fitness tracker.

---

## 3. Design language [observed]

- **Palette:** near-black background (`#0B0B0F`-like), warm gold (`#E8C15A`-like) for CTAs, medals, highlights and active states; white/off-white body text; muted grey secondary text.
- **Typography:** bold condensed-feeling sans for headlines ("Build your 3-month workout plan"), small all-caps gold labels for section headers ("HIGHEST RANK", "NOVEMBER LEADERBOARDS", "GUILD MASTER · WEEKLY CHALLENGE").
- **Imagery:** engraved/etching-style anatomical illustrations for every exercise (cream background, muscle groups highlighted in gold/orange) — a consistent, ownable art style instead of photos or video.
- **Iconography:** custom gold line icons (flame = streak, coin = gold, bell = notifications, trophy, lightning = EXP).
- **Tone of voice:** motivational second person, game-framed: "The best project you'll ever work on is you. Level up in real life." / "Your only competition is who you were yesterday. Beat that player today."
- **Surfaces:** everything lives in rounded cards (~16–20 px radius) with subtle borders; bottom sheets for actions; a persistent 5-tab bar with a raised gold centre button.

---

## 4. Navigation map [observed]

Persistent bottom bar, 5 destinations:

| Tab | Icon | Contents (observed) |
|---|---|---|
| **HOME** | house | Player card, Daily Quests, Weekly Challenge, Highest Rank card, plan-builder CTA carousel, Monthly Leaderboards, Mobility of the Week |
| **MARKET** | storefront | Gold marketplace (tab exists; contents **[not observed]** in the recording) |
| **CREATE** | raised gold **+** | Bottom sheet "Start a Workout": Free Workout / Workout Plan (Premium) / Presaved Workout / Stretching & Mobility |
| **SOCIAL** | chat bubbles | Feed of friends' workouts, stories, likes/comments **[not observed directly; referenced by notifications & profile]** |
| **ACCOUNT** | person | Profile: FEED / STATS / PLAN tabs, class medals, achievements, settings |

Top bar on Home: app logo + wordmark, **gold balance pill** (5,150), **streak pill** (flame, 0), **notifications pill** (bell, 16 unread).

---

## 5. Screen-by-screen teardown

### 5.1 Home — top: player card + Daily Quests + Weekly Challenge

![Home — quests and challenge](rankup-screens/02-home-quests.png)

- **Player card:** display name ("Abuldahab"), "Fitness Level: Advanced" **[inferred: set at onboarding]**, big LEVEL badge (3), EXP progress bar with exact fraction: **130 / 400 EXP to Level 4**.
- **Daily Quests (0/4)** — "Complete all to keep your streak". The four quests observed:
  1. Hit your daily water
  2. Hit your daily calories
  3. Complete today's mobility routine
  4. Complete today's stretches
  Each is a checkbox row; the card header shows completion as `0/4`.
- **Guild Master · Weekly Challenge** — time-boxed ("5d 5h left"), named like a quest ("Three-day warrior — Finish three workouts this week and claim the gold"), progress `0 / 3 workouts`, reward pill: **+200 Bonus Gold**.

### 5.2 Home — middle: Highest Rank, plan CTA, Leaderboards, Mobility of the Week

![Home — rank and leaderboards](rankup-screens/00-home.png)

- **HIGHEST RANK card:** the player's best class — **Roamer** (Walking · Highest Class), **Bronze**, with a bronze medal render and progress **630 / 5000 XP to Silver**.
- **Plan-builder CTA (carousel card):** "YOUR WORKOUT PLAN — Build your 3-month workout plan. Made from your goals, equipment and training days. Start ranking up from day one." Three input chips — *Your goals / Your equipment / Your days* — and a full-width gold button **BUILD MY PLAN**. Carousel dots show this is one of several rotating Home cards.
- **NOVEMBER LEADERBOARDS** (monthly, countdown "1d 05h" to month end):
  - *Most EXP* — rank **#26** (630 EXP · 10 EXP behind #25)
  - *Most km run* — "Not ranked yet: sync a run"
  - *Most km walked* — rank **#8** (3.5 km · 1.8 km behind #7)
  Leaderboard rows always show the gap to the next player above — a deliberate "one more push" mechanic.
- **MOBILITY OF THE WEEK card** (NEW badge): "Mobility Routine — 7 moves · ~13 min · needs foam roller", exercise thumbnail strip (+2 overflow), **VIEW ROUTINE** and **START** buttons.

### 5.3 Mobility Routine (weekly content drop)

![Mobility routine](rankup-screens/03-mobility-routine.png)

- Bottom-sheet style page: "MOBILITY OF THE WEEK — Mobility Routine. 7 moves · ~13 min · needs foam roller · a new routine every Saturday, your changes stay until then."
- Exercise rows: illustration, name, target muscle, prescription (**2 × 40s** each):
  Wall Chin Tuck with Finger Guidance (Neck) · Standing Dynamic Chest Stretch (Chest) · Prone Alternating Swimmer (Lower back) · Backward Rollover to Straddle Forward Reach (Abdominals) · Bodyweight Monster Walk (Glutes) · Squat to Overhead Reach (Quadriceps) · Seated Single-Calf Foam Roll (Calves · Foam roller)
- Full-width gold CTA: **START THIS ROUTINE**.

### 5.4 Exercise Guide page

![Exercise guide](rankup-screens/04-exercise-guide.png)

Opened from any exercise row. Structure:
- **Illustration carousel** — "START POSITION" / step frames ("STEP 1 OF 4" on another exercise), dot indicators.
- **Name + tag chips:** target muscle (Neck), equipment (Body Only), difficulty (Beginner), **class** (Monk). Second example: Cross-Body Mountain Climber — Abdominals · Body Only · Intermediate · **Berserker**. → Every exercise is tagged to exactly one class; that tag decides which class earns EXP. **[inferred from tags + class system]**
- **MY NOTES** — free-text personal notes ("Add a note for yourself: seat height, grip, a cue that works.").
- **Guide / History** segmented tabs (History = your past performances of this exercise **[inferred]**).
- **DESCRIPTION** paragraph + numbered **INSTRUCTIONS** (step-by-step form cues).

### 5.5 Notifications

![Notifications](rankup-screens/05-notifications.png)

Grouped **TODAY / THIS WEEK**, unread gold dot per item. Observed types (this is the retention engine, in writing):
- Social prompt: "See who's training — Open Social and see what your friends trained today. A like or a comment keeps everyone going."
- Daily reminder: "Today's reminder — The best project you'll ever work on is you. Level up in real life."
- Economy explainer: "Your gold grows with you — Daily quest streaks, level ups, rank ups and the weekly challenge all pay gold. Check your total on Home."
- Morning greeting, personalised: "Good morning, Abuldahab — Your only competition is who you were yesterday. Beat that player today."
- Nutrition nudge: "Fuel the gains — Training is half the work. Check your meals for today and swap any food you don't like."
- Tip of the day: "Eat real food most of the time: vegetables, fruit, protein and whole grains give your training real fuel."
- Guild recruitment: "Better together — Start a guild with your gym friends or join one. Guilds climb together and you see each other's progress."

### 5.6 Account / Profile

![Profile](rankup-screens/01-profile.png)

- Header: username (`youssef.abuldahab`), "···" menu, settings gear.
- Avatar (initial letter in gold circle, "+" to change), counters: **Workouts 3 · Followers 0 · Following 0**.
- Display name + overall rank badge (**BRONZE**) + **Join a guild** pill button.
- Stat chips row: **Level 3** · **0 streak** (flame) · **630 EXP** (lightning) · **0 likes** · **0 PRs** (trophy).
- Overall EXP bar: 130 / 400 EXP → Level 4.
- **Class medal row** — five large bronze medals, one per class, each labelled with its current tier: **Roamer · Monk · Warrior · Berserker · Pacer** (all Bronze for this account).
- **ACHIEVEMENTS** entry card: "Frames, badges and like icons you unlock" → cosmetic unlocks (profile frames, badges, like icons).
- Three tabs: **FEED / STATS / PLAN**.

**FEED tab:** the player's own posts as cards — "Night walk", "Evening walk", "Afternoon walk", each with a like (flexed-arm) counter at 0. → Walks/runs are auto-posted as feed items. **[observed]**

### 5.7 STATS tab

![Stats](rankup-screens/06-stats.png)

- **RUN & WALK BESTS** (All time): *Longest walk* — 1.30 km (Walk · 10 Nov); *Fastest pace* — 10:46 /km (Walk · 10 Nov).
- Only run/walk bests were visible in the recording; lifting PRs are tracked separately (the "0 PRs" chip on the profile). **[partially observed]**

### 5.8 PLAN tab — Training Calendar

![Plan — training calendar](rankup-screens/07-plan-calendar.png)

- First-visit **coach-mark tour (1 OF 2)**: "Training calendar — Everything you log, day by day. Rings are planned, gold means done. Tap the header for the whole month." (Skip / Skip all / NEXT.)
- **TRAINING CALENDAR** card: week strip (Sat 28 Nov – Fri 4 Dec in the recording; today highlighted gold), **MONTH VIEW** button, **SHARE THIS WEEK** button.
- Day detail panel: "Sunday, 29 November — Nothing logged on this day."
- **YOUR PLAN** section below: "Workouts and meals, month by month" → the AI plan (Premium) lives here. **[section observed; plan contents not observed — account had not built a plan]**

### 5.9 CREATE — Start a Workout sheet

![Create sheet](rankup-screens/08-create-sheet.png)

The gold **+** opens "Start a Workout — Choose how you want to train":
1. **Free Workout** — "Start empty and add exercises as you go"
2. **Workout Plan** — **PREMIUM** badge + lock — "Your next scheduled workout"
3. **Presaved Workout** — "Pick from your saved workouts"
4. **Stretching & Mobility** — "Guided stretches and mobility routines"

### 5.10 Add Exercise — library, search, filters

![Exercise library](rankup-screens/10-exercise-library.png)

- Full-screen modal: search field ("Search exercises"), three filter chips: **Muscles ▾ · Equipment ▾ · Classes ▾**.
- List: alphabetical, each row = illustration, name, `Muscle · Equipment`, ⓘ button (opens the Guide page, §5.4). Skeleton loading placeholders while the list loads. **[observed]**
- Multi-select: tapping rows selects them; bottom CTA counts the selection ("Add 1 Exercise" / "Select Exercises to Add").

**Classes filter sheet** — the classes defined in the app's own words:

![Class filter](rankup-screens/09-class-filter.png)

- **Monk** — "Mobility, bodyweight & control"
- **Warrior** — "Strength & bodybuilding lifts"
- **Berserker** — "Explosive & conditioning work"
- (Pacer and Roamer are fed by runs/walks/steps, not the exercise library. **[inferred]**)
- Selected filters show a count badge on the chip ("Classes 1"); **SHOW RESULTS** applies; **Clear** resets.
- Library scale: the list scrolls through hundreds of illustrated exercises (Air Bike → Barbell complex lifts → push-up variations…) with infinite scroll ("Loading more exercises…"). **[observed]**

### 5.11 Active Workout player

![Workout player](rankup-screens/11-workout-player.png)

- Header: workout name ("Sunday's Workout"), live elapsed timer (red recording-style dot, 00:32 → 01:02 across the recording), X to exit.
- **Exercise carousel** (top): thumbnail chips of the workout's exercises in order; current one gold-outlined; an **Add** tile at the end adds exercises mid-workout.
- **Hero illustration** of the current exercise (animated/step frames).
- Action chips: **Tutorial** (opens Guide, §5.4) · **Notes** · **Replace** (swap exercise) · **Rest 1:30** (rest-time setting).
- **Set logging:** segmented control **Reps | Hold**:
  - *Reps mode:* table SET / KG / REPS, numeric inputs, per-set checkbox.
  - *Hold mode:* SET / KG / HOLD (SEC) with a **▶ Start** timer button per set.
  - **+ Add Set**; **NEXT SET** primary button.
- **Smart pre-fill [observed helper text]:** "Grey numbers are pre-filled from your last logged session for this exercise. Kg applies in both Reps and Hold mode — switching modes does not clear it."
- **In-workout coach-mark tour (7 steps)** — step 5 of 7 explains: "Next set — Ticks your next set, or opens its timer. When every set is done it says Next exercise, and on the last one Finish workout."

### 5.12 Rest timer

![Rest timer](rankup-screens/14-rest-timer.png)

- After ticking a set: full-width circular countdown overlay (started 1:30, seen at 01:27), controls **−15s · SKIP REST · +15s**.
- The completed set shows a gold check; below, an **"Up next"** card previews the next exercise (Double-Kettlebell Thruster) and the primary button becomes **NEXT EXERCISE**.
- System note on the player: "Ring on time when the phone is locked: allow alarms" → rest timer can ring on the lock screen with alarm permission. **[observed]**
- The recording ends here; the **workout-finish / rewards screen** (EXP & gold award, rank-up celebration) is **[not observed]** — the store listing confirms level-up and rank-up celebration moments exist.

---

## 6. The game systems, reverse-engineered

### 6.1 Two progression tracks

Rank Up runs **two parallel ladders**:

1. **Account Level** (Level 3 → 4 needs 400 EXP; the account had 130/400 banked toward it, 630 EXP lifetime shown on the profile). Fed by everything.
2. **Class Ranks ×5** — each class has its own XP pool and tier. Observed threshold: **Bronze → Silver = 5,000 XP** in a class (Roamer at 630/5000).

### 6.2 The five classes

| Class | Fed by | In-app definition / notes |
|---|---|---|
| **Warrior** | Bodybuilding / strength lifts | "Strength & bodybuilding lifts" |
| **Monk** | Calisthenics, mobility, bodyweight control | "Mobility, bodyweight & control" |
| **Berserker** | Functional / explosive conditioning | "Explosive & conditioning work" |
| **Pacer** | Running | Fed via Health Connect / synced runs (Strava etc.) |
| **Roamer** | Walking & daily steps | Fed via Health Connect steps/walks |

- **Rank ladder per class:** Bronze → Silver → (Gold …) → Diamond, "with gold at every tier" (store listing). Full ladder **[partially observed]**: Bronze and Silver and Diamond are named in the listing; intermediate tiers not seen on screen.
- The **HIGHEST RANK** card on Home surfaces whichever class is furthest along.
- Exercise→class mapping is by tag (§5.4): e.g. a neck mobility drill earns **Monk** XP; Cross-Body Mountain Climber earns **Berserker** XP.

### 6.3 EXP economy [observed + inferred]

Sources seen or referenced on screen: logged sets/workouts, runs, walks, steps (Health Connect sync), daily quests, weekly challenge. Numbers observed:
- This account: **630 total EXP**, all of it apparently in Roamer (walks) — matches "Most km walked #8, 3.5 km" and three walk posts.
- Leaderboard framing ("10 EXP behind #25") shows EXP is also the monthly competitive currency.
- **Premium raises the daily EXP cap** (listing) → a free daily EXP cap exists. **[inferred from listing]**

### 6.4 Gold economy

- Balance shown everywhere in the top bar (5,150 on this account).
- **Sources** (from the app's own notification): "Daily quest streaks, level ups, rank ups and the weekly challenge all pay gold." Plus: **500 gold at every 5-day streak milestone** and weekly-challenge gold (listing); **+200 Bonus Gold** for the observed weekly challenge; gold at every class tier-up (listing).
- **Sinks:** the **Market** tab — "Marketplace offers from real brands paid with the gold you earn" (Premium expands this, per listing); cosmetic unlocks via Achievements (frames/badges/like icons) **[inferred sink]**.
- Design read: gold is a soft currency earned only by training (no purchase observed), spent on real-brand offers + cosmetics — a retention loop, not a cash shop. **[inferred]**

### 6.5 Retention loops (all observed)

| Loop | Mechanic |
|---|---|
| **Daily Quests** | 4/day (water, calories, mobility, stretches); completing all "keeps your streak" |
| **Streak** | Flame counter in top bar + profile; 500 gold per 5-day milestone |
| **Weekly Challenge** | Set by the "Guild Master"; 3 workouts/week → +200 gold; countdown timer |
| **Mobility of the Week** | Fresh routine every Saturday — weekly content drop |
| **Monthly Leaderboards** | Most EXP / Most km run / Most km walked; "distance to next rank" shown on every row |
| **Notifications** | Daily motivational + educational pushes (§5.5) — at least 7 distinct templates in one week |
| **Social** | Friends' workouts in Social; your walks/workouts auto-post to your profile Feed; likes use a flexed-arm icon |
| **Guilds** | Join/create a guild; guild progress visibility; weekly challenge is guild-flavoured ("Guild Master") |
| **Achievements** | Unlockable profile frames, badges, like icons |

### 6.6 Premium

From the listing + the locked UI:
- **3-month AI training plan** + matching **nutrition plan**, built from goal, body, equipment and favourite training styles (the Home "BUILD MY PLAN" card is the funnel; the PLAN tab holds "workouts and meals, month by month").
- **Workout Plan** start option is Premium-locked (§5.9).
- Much higher **daily EXP cap**; **bigger rank-up gold**; **Marketplace offers** from real brands.
- Available "today with event codes; subscriptions are coming soon" → the app is pre-subscription-launch; Premium is currently distributed by promo codes. **[observed from listing]**

### 6.7 Integrations

- **Health Connect** — runs, walks and daily steps recorded by other apps (Strava named) earn Pacer/Roamer EXP automatically.
- **Offline-first workout logging** (listing): "Your workout stays on your phone until you finish, so a bad connection never costs you a set." The recording shows the same: the in-progress workout persists with a live timer.
- **Photos** can be attached when finishing a workout (listing) **[not observed]**.
- Guided stretching/mobility with a rest timer (listing + §5.3/5.12).

---

## 7. Reconstructed data model [inferred]

Entities implied by the screens, for anyone rebuilding a similar system:

- `User` — username, display name, avatar, fitness level, account level, total EXP, gold balance, streak, guild_id
- `ClassProgress` — user_id × class (Warrior/Monk/Berserker/Pacer/Roamer), class XP, tier
- `Exercise` — name, illustration frames, primary muscle, equipment, difficulty, class tag, description, instruction steps
- `Workout` — user_id, date, source (free/plan/presaved/routine), exercises[], status, photo
- `SetLog` — exercise, set #, kg, reps | hold_seconds, done, (pre-filled from last session)
- `DailyQuest` — type (water/calories/mobility/stretch), date, done
- `WeeklyChallenge` — goal (n workouts), progress, gold reward, deadline
- `LeaderboardEntry` — month, category (EXP/run km/walk km), value, rank
- `Achievement/Unlock` — frames, badges, like icons
- `Post` — user feed item (walk/run/workout), likes, comments
- `Guild` — members, collective progress
- `Notification` — template type, scheduled push (morning greeting, tip of the day, reminders…)
- `Plan` (Premium) — 3-month generated training + nutrition plan, month-by-month calendar

---

## 8. UX patterns worth stealing

1. **Coach-mark tours everywhere** — Plan tab tour is 2 steps; the workout player tour is **7 steps**. Every complex surface teaches itself on first visit, with Skip / Skip all.
2. **Gap-to-next-rank on every leaderboard row** ("10 EXP behind #25") — converts a rank into a task.
3. **Pre-filled grey numbers** from your last session — logging a repeat exercise takes seconds; mode switches (Reps/Hold) never wipe the kg.
4. **The quests are mostly not workouts** — water, calories, stretches: the daily loop can be completed on a rest day, protecting the streak.
5. **Notifications as content** — tips, greetings and economy explainers, all in the game's voice, not generic "We miss you".
6. **One art style everywhere** — the engraved anatomical illustrations make even a settings-adjacent screen feel like the same world.
7. **Skeleton loading** in the exercise library; **offline-persistent** active workout.

---

## 9. Comparison: Rank Up vs Leap Arena (the reference video)

The Leap walkthrough (TikTok, @leap.calisthenics) shows a **calisthenics-only** RPG trainer. Side by side:

| Dimension | **Leap Arena** | **Rank Up** |
|---|---|---|
| Scope | Calisthenics only | 5 disciplines: lifting, calisthenics, conditioning, running, walking |
| Onboarding | Long profile setup (photo, name, age, weight, height, equipment, style) then a **physical assessment** (max pull-ups/push-ups counters) | Fitness level set (e.g. "Advanced"); no physical test observed |
| Progression | **Tiers** per level (assessment placed the user at **Tier 2 "Ephebe"**) + Rank Points; programs gated by tier | **Account Level + 5 class rank ladders** (Bronze→Diamond), 5,000 XP Bronze→Silver |
| Programs | Fixed authored programs (Beginner A / Beginner B / Foundation) with stats: weeks, days/week, min/session, phases (Foundation → Build-up) | AI-generated 3-month personal plan (Premium) + weekly mobility routine + free/presaved workouts |
| Workout day structure | Warm-Up → Strength → Accessories → Cool-Down blocks with sets×reps per exercise | Free-form exercise list; per-set Reps/Hold logging; rest timer 1:30 with ±15s |
| Exercise demos | **YouTube video** embeds | Own **engraved illustration** step frames + written cues |
| Logging | Check off prescribed sets | Full manual logging (kg/reps/hold), pre-filled from last session |
| Economy | Rank Points | EXP + **Gold** (spendable in a Market, incl. real-brand offers) |
| Social | Community tab (posts) | Social tab, profile Feed, likes, guilds, monthly leaderboards |
| Retention | Streak/level framing in profile | Daily quests, streaks, weekly guild challenge, leaderboards, rich push templates |
| Monetisation | Not shown in video | Premium: AI plans, higher EXP cap, more gold, marketplace (codes now, subscriptions soon) |

**Read:** Leap is a *guided program* product — assess, place, follow the plan. Rank Up is a *logging + game-economy* product — log anything, everything pays EXP/gold, compete monthly. Rank Up's systems are broader (economy, guilds, market, leaderboards); Leap's onboarding assessment and fixed authored programs give a clearer first-week path.

---

## 10. What was NOT observed (gaps)

- Market tab contents and gold prices.
- Social tab layout (only notifications/profile references seen).
- Workout-finish rewards screen (EXP/gold award animation, rank-up moment).
- Plan builder flow (goals/equipment/days inputs) and a generated plan.
- Achievements page contents; Guild screens; Settings.
- Sign-up/onboarding flow (recording starts on an existing account).
- Run/walk tracking screen (GPS) — walks appear as results, not live tracking.
- iOS version (all material is Android).

To close these gaps: one more recording covering Market, Social, a workout taken to the Finish button, and the BUILD MY PLAN flow.

---

## Appendix A — Source inventory

| Source | File |
|---|---|
| Rank Up screen recording (2:11, 1080×2340) | `rankup-recording.mp4` (via Google Drive, 29 Nov 2026) |
| Screenshots (15, full resolution) | `rankup-screens/00–14` |
| Leap Arena TikTok walkthrough (1:26) | `leap-arena-tiktok.mp4` + extracted frames |
| Store listing text | Google Play, `app.rankupfit`, read 29 Nov 2026 |

*End of teardown.*
