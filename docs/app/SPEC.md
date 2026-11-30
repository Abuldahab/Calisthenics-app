# Tara (Android) — product and design spec

Native Flutter app for one user (Youssef). Calisthenics and gym together, with a role-playing progression layer.
The structure, layout and interaction patterns follow the Rank Up teardown (`docs/reports/rankup-teardown.md`, plus the 15 reference screenshots kept locally in `reference/`, which are not committed).
Tara uses its own name, colours, icons, medals and exercise art. Market, Social, posting and sharing are left out.

## 1. Platform and tech
- Flutter (stable), Android only (minSdk 26, target latest). Portrait.
- State: Riverpod. Routing: go_router. Storage: Drift (SQLite), offline-first. Nothing needs a server.
- Health Connect (`health` package): steps, walks and runs feed Roamer and Pacer.
- Notifications: `flutter_local_notifications` + exact alarms (`SCHEDULE_EXACT_ALARM`). The rest timer rings on the lock screen.
- 3D exercise player: the existing three.js engine (`js/p3d/`, `js/vendor/three.module.min.js`) is bundled as an asset and shown in `webview_flutter`. The JS bridge sends commands play, pause, speed, seek and setExercise(id).
- Exercise thumbnails and "step frames": PNGs pre-rendered from the same rig, on a cream background, in a line-art look (see §3.3).
- Import: on first launch, offer "Import from Tara web" and read the JSON backup that the web app exports.
- CI: a GitHub Actions workflow builds a release APK on every push to `app-dev` and attaches it to a GitHub Release.

## 2. Design tokens (Tara colours, Rank Up layout)
Measured from 1080×2340 px screenshots at about 2.625 px/dp.

| Token | Rank Up (reference) | Tara |
|---|---|---|
| Background | #0C0C0E, with a warm radial glow under the top bar | #0E1116, with a cool slate glow |
| Card | #16151B, 1 px border at 6% white | #171C24, 1 px border at 6% white |
| Card, highlighted (challenge/rank) | warm brown gradient, gold border at 35% | ember gradient #2A1C17→#171C24, ember border at 35% |
| Accent (CTA, active tab, checkbox, labels) | gold #F0C468 | ember #FF7A45 |
| Accent text on accent | #1A1408 | #1B120C |
| Primary button | cream #F3EEE6, black text | chalk #ECE7DE, slate text |
| Illustration panel | cream #EFE9DD | chalk #ECE7DE |
| Text primary / secondary / muted | #F2F2F2 / #A9A6AE / #6E6B73 | #ECE7DE / #9AA3B0 / #6B7482 |
| Success | — | #4CC38A |
| Streak flame | orange-red | #FF5A36 |

- Radius: cards 20 dp; pills and chips fully round; primary buttons 16 dp; square icon tiles 14 dp; thumbnails 14 dp.
- Spacing: screen padding 20 dp; card padding 18 dp; gap between cards 16 dp.
- Type: headings and buttons use Rajdhani SemiBold/Bold (OFL); body uses Inter (OFL), bundled offline. Section labels: 13 sp, uppercase, tracking +2, accent colour.
  - Sizes: screen title 26; card title 22; body 16; secondary 14; big numbers 28-56.
- Motion: tap = scale to 0.97 for 120 ms, spring back. Sheets slide up over 280 ms with an easeOutCubic curve. Progress bars animate width over 600 ms. Celebrations use a 600 ms spring scale with particles.
- Skeleton loaders: shimmer on card-shaped placeholders while any list loads (reference: Home and Account show skeletons first).

## 3. Shell
### 3.1 Top bar (Home only)
- Logo mark + "TARA" wordmark (Rajdhani, accent). On the right, 3 pills, 34 dp high, with an accent border at 40%:
  - gold coins + balance;
  - flame + streak;
  - bell + unread count, with a dot.
- The bell opens the Notifications screen.

### 3.2 Bottom bar
- A floating bar inset 16 dp, 72 dp high, radius 24, card colour with a border.
- Five slots: HOME (house), PLAN (calendar-sparkle), raised centre button (+, 52 dp accent circle with a glow, label CREATE), JOURNEY (stairs), ACCOUNT (person).
- The active slot shows its icon and label in the accent colour, with a 4 dp dot above it.

### 3.3 Exercise art
- The rig renders each exercise's key poses as 1080 px PNGs: chalk background, light-grey figure with dark outline, worked muscles tinted ember.
- Each exercise has 2-4 "step frames" for the guide carousel, plus one thumbnail.
- A YouTube search link on every exercise opens real form videos.

## 4. Screens
### 4.1 Home (scroll)
1. **Player card:** name, "Fitness level: Advanced", level badge (square, outlined, number over "LEVEL"), accent progress bar, "130 / 400 EXP to Level 4".
2. **Daily quests (x/4):** "Complete all to keep your streak".
   - Rows: icon tile, text, accent checkbox. Water, calories, mobility routine, stretches.
   - Water and calories open quick-log sheets: glasses or ml, and kcal from the meal plan. Mobility and stretches tick when the routine is finished.
3. **Weekly challenge card** (highlighted): label "COACH · WEEKLY CHALLENGE", countdown "5d 5h left", italic title and description, progress "0 / 3 workouts", reward pill "+200 Bonus Gold". Claim when done.
4. **Highest rank card:** medal, class name, "<discipline> · Highest class", tier in accent colour, bar "630 / 5000 XP to Silver".
5. **Carousel of CTA cards** with dots:
   - Build my plan: goals, equipment and days chips, then BUILD MY PLAN.
   - Today's workout: START.
   - The current skill step on the journey.
6. **"You vs last month"**, in place of leaderboards: Most EXP, km run, km walked. Each row says how far behind or ahead of last month's same day you are.
7. **Mobility of the week:** "7 moves · ~13 min · needs …", thumbnail strip, VIEW ROUTINE and START. A new routine every Saturday; edits last until then.

### 4.2 Mobility routine (bottom sheet, full height)
- Label, title, meta line.
- Rows: thumbnail, name, target muscle, prescription "2 × 40s", chevron.
- Primary button START THIS ROUTINE runs it in the workout player in hold mode, with 40 s timers.

### 4.3 Exercise guide
- Top half: chalk panel with step-frame carousel ("START POSITION", "STEP n OF m", dots) and a 3D toggle that switches to the live player (pause, speed, rotate).
- Back button: a dark square, radius 14.
- Title (Rajdhani 30) and chips: muscle (accent-tinted), equipment, difficulty, class.
- MY NOTES card with + to edit.
- Guide / History segmented control.
  - Guide: DESCRIPTION, numbered INSTRUCTIONS with accent number tiles, then Tara extras (focus cues, common mistakes, why, alternatives).
  - History: past sessions, records and an e1RM chart.

### 4.4 Create sheet
"Start a Workout — Choose how you want to train", with 4 rows (icon tile, title, subtitle, chevron):
- Free Workout.
- Today's Plan Workout (unlocked; this is the program day).
- Saved Workouts.
- Stretching & Mobility.

### 4.5 Add Exercise (full-screen modal)
- X, title, search field, then filter chips Muscles ▾ · Equipment ▾ · Classes ▾. A chip with filters set turns accent and shows a count badge.
- Each filter is a bottom sheet with checkbox rows, Clear, and SHOW RESULTS.
- "ALL EXERCISES" list: thumbnail, name, "Muscle · Equipment", ⓘ (opens the guide).
- Multi-select shows an accent left bar on chosen rows. The bottom button reads "Select Exercises to Add" or "Add N Exercises".
- Skeleton rows while loading.
- Library: everything in `js/library.js` and every ladder step, plus mobility and stretch moves.

### 4.6 Workout player
- Header: X, workout name, red recording dot and elapsed time.
- Horizontal exercise strip (circle thumbs and names, current one in accent), with an "Add" tile.
- Chalk hero panel: step frames animate, or the 3D player.
- Chips: Tutorial, Notes, Replace (the alternatives sheet, then "this workout only" or "pin in program"), Rest m:ss.
- Exercise name and "Set x of n".
- Reps | Hold segmented control.
  - Reps table: SET, KG, REPS, checkbox.
  - Hold table: SET, KG, HOLD (SEC) with a ▶ Start timer button.
  - Grey placeholders come from the last session. Kg carries over between modes.
- Tara extras: set type (warm-up, drop, failure), RIR, smart next-set suggestion line, live PR toast.
- + Add Set, then the primary button NEXT SET. It becomes NEXT EXERCISE, then FINISH WORKOUT.
- First visit runs a 7-step coach-mark tour.

### 4.7 Rest timer overlay
- Blurred backdrop, "RESTING", a 170 dp ring with big digits (Rajdhani 56).
- Buttons: −15s, SKIP REST (accent outline), +15s.
- "Up next" card with a thumbnail.
- Banner "Ring on time when the phone is locked: allow alarms" until permission is granted.

### 4.8 Workout finish (our design)
- Summary: time, volume and sets.
- EXP counted up per class, with each class bar filling.
- Gold earned, records list, then level-up, rank-up or achievement celebrations in a queue.
- Optional photo.

### 4.9 Plan tab
- Training calendar card: week strip with day cards (ring = planned, accent fill = done), arrows, MONTH VIEW, and a day detail panel.
- YOUR PLAN: the current month's workouts and the meal plan for today (meals, swaps, macros).
- First visit runs a 2-step coach-mark tour.

### 4.10 Plan builder (wizard)
- Steps: goal, body (weight, height, age, body fat), equipment (the gear toggles), training days, favourite styles, food (budget tier, dislikes).
- Output:
  - A 12-week training plan: Youssef's current program, with its block periodisation and ladders.
  - A nutrition plan: Mifflin-St Jeor, protein 1.6-2.2 g/kg, Egyptian foods, 3 budget tiers, and a swap list per meal.

### 4.11 Journey tab
- The Tara level map: each skill ladder is a world, each step a level node (done, current, locked), and the last step is the boss.
- Chapters of the 12-week block run across the top.

### 4.12 Account
- Header: username, ··· and settings.
- Avatar (letter in an accent ring, + to change). Counters: Workouts · PRs · Best streak.
- Name, overall tier badge, "Gear" pill (in place of Join a guild).
- Stat chips: Level, streak, EXP, PRs.
- EXP bar to the next level.
- Five class medals (Roamer, Monk, Warrior, Berserker, Pacer) with the tier under each. Our own medal art: tier-coloured rims and an icon per class.
- ACHIEVEMENTS card (frames, badges).
- Tabs: HISTORY (in place of Feed: workout cards) · STATS (run and walk bests, lift records, muscle map) · PLAN (shortcut to 4.9).

### 4.13 Notifications
- Grouped TODAY / THIS WEEK, with an unread dot.
- Templates, in our own words: morning greeting with the name, training reminder on plan days, the economy explained, a nutrition nudge, tip of the day, streak at risk at 20:00, rest-day mobility.

### 4.14 Settings
- Rest default, sound, vibration, alarms permission, units.
- Gear toggles, Health Connect connect, export/import.
- Language (Arabic or English, see §8).

## 5. Game systems
- **Account level:** EXP needed for level L→L+1 = 100·(L+1) (matches the observed 400 for 3→4).
- **Classes:** Warrior (gym lifts), Monk (calisthenics, mobility, bodyweight control), Berserker (explosive and conditioning), Pacer (running), Roamer (walking and steps).
  - Every library exercise carries one class tag.
  - Ladder steps are Monk, except explosive pulls and plyometrics, which are Berserker.
- **Tiers per class:** Bronze, Silver, Gold, Platinum, Diamond.
  - Bronze→Silver takes 5000 class XP (observed). Each next tier costs ×1.6: 8000, 12800, 20480.
  - Gold is paid at every tier-up: 300, 600, 1000, 1500.
- **EXP:**
  - Set: working set 10 + min(20, kg×reps/100); hold set 10 + hold seconds/6.
  - Cardio: 3 per minute, or 10 per km walked or run.
  - Steps: 1 per 200 steps, up to 100 a day.
  - Other: finished workout 50, PR 40, ladder step 150, boss 600, daily quest 25, weekly challenge 200.
  - Daily EXP cap: 1500 (premium doesn't exist, so there is one cap).
- **Gold:**
  - 50 per level, tier-up gold as above, 500 per 5-day streak milestone, weekly challenge 200, all four daily quests done 50.
  - Sinks: streak shields (300) and cosmetic frames, inside Achievements.
- **Streak:** a day counts when all 4 daily quests are done (as in Rank Up). Shields protect a missed day.
- **Weekly challenge:** rotates each week between 3 workouts, 60 working sets, 2 PRs and all ladder slots. Claimed for gold.
- **Achievements:** the 19 current Tara achievements, plus class milestones. Each unlocks frames and badges.

## 6. Data model (Drift tables)
- `profile`: name, username, fitness level, body stats, goal, gear, settings.
- `exercises`: id, name, Arabic name, main muscles, helper muscles, equipment, difficulty, class, how-to, cues, frames, 3D id.
- `workouts`: id, date, source, name, start, end, notes, photo.
- `sets`: workout, exercise, index, type, mode (reps/hold), kg, reps, seconds, RIR, done.
- `ladder_progress`: ladder id, step, plus the event log.
- `xp_events`: time, class, amount, reason (feeds both levels; everything can be recomputed).
- `gold_events`: time, amount, reason.
- `quests`: date, type, value, done, claimed.
- `challenges`: week, type, claimed.
- `achievements`: id, unlocked at.
- `plan`: weeks[] of days, each with items.
- `meal_plan`: days[] of meals, each with foods and macros.
- `notifications`: id, time, type, text, read.
- `health_sync`: day, steps, walk km, run km.

## 7. Phases (an APK at the end of each)
1. Shell, theme, Home (static data), Add Exercise, Exercise Guide, Workout player, Rest timer, import from Tara web.
2. EXP, gold and classes engine; Account; finish screen and celebrations; quests, streak, challenge; Health Connect.
3. Plan tab, plan builder, nutrition plan, meal swaps, water and calorie logging.
4. Journey, notifications, coach-mark tours, mobility of the week, achievements and frames, polish, performance.

## 8. Open choices (defaults if not answered)
- Language: English UI like the reference, with Arabic coaching text where it already exists. Default: English UI, Arabic cues.
- Units: kg, km.
