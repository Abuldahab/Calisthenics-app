# Tara: build spec (behavior only)

Personal training PWA for Youssef and friends. Arabic (Egyptian) UI with English exercise names. Works offline, installs to the home screen, stores data on the device.

## 1. Screens
1. **Home**: this week (block week 1-12, deload flag), today's session card with Start, week strip (Sat..Fri), streak, quick stats.
2. **Routines**: 6 sessions (Sat calisthenics pull, Sun gym legs, Mon zone 2, Tue calisthenics push, Wed gym upper, Fri intervals). Each opens a routine preview.
3. **Live workout**: header with elapsed time (pause/resume), exercise cards, each with set table, notes, rest setting, menu (replace, reorder, superset, add warm-up sets, remove). Finish and discard.
4. **Exercise page**: demo video, how-to steps, focus cues, common mistakes, muscles, alternatives, records, history graph, set records table.
5. **Skills**: 8 ladders (Front Lever, Back Lever, Human Flag, Muscle-up, Handstand, L-sit, HSPU, Planche). Each step: video, target, rule to move on, advance/back buttons.
6. **History**: list of finished workouts; open one to see all sets, duration, volume, PRs hit.
7. **Progress**: per-exercise graphs (best set, e1RM, volume), weekly sets per muscle, body weight log.
8. **Settings**: units, default rest, sounds/vibration, previous-values mode, export/import backup, reset.

## 2. Set logging
- Row: set number (tap to change type: W warm-up, N normal, D drop, F failure), previous value, weight (kg), reps or seconds, RIR, tick.
- Exercise types: weight+reps, bodyweight+reps (optional added weight), assisted (negative weight), duration hold, cardio (minutes).
- Placeholders show target from the plan; previous shows last session's same set.
- Tick: saves the set, plays tick sound, starts rest timer (unless next set is a drop set or rest is off), checks PRs.
- Add set copies the previous row. Swipe or menu removes a set.

## 3. Rest timer
- Per exercise default from the plan; editable live (-15 s / +15 s / skip).
- Floating bar with countdown ring; at zero: sound + vibration (where supported) + visual flash.
- Must survive screen lock using an end timestamp, not an interval count.

## 4. Records
- Epley e1RM = w × (1 + reps/30) for reps ≤ 12.
- Per exercise PRs: heaviest weight, best e1RM, best set volume, best session volume, most reps, longest hold.
- Live PR toast with a small celebration animation when a ticked set beats a PR.

## 5. Plan logic
- 12-week cycle from first logged workout: weeks 1-5 build (main lifts 4×4-6), 6 deload + test (half the sets), 7-11 strength (main lifts 5×3-5), 12 deload + test.
- Progression hint: when all working sets hit the top of the rep range at target RIR, show "+2.5 kg upper / +5 kg lower next time".
- Back rule reminder on hinge/squat exercises.

## 6. Alternatives (replace)
Every exercise lists equipment-based alternatives, e.g. Human Flag → rack-upright flag, side plank progression; Back Squat → leg press; Trap-bar DL → hip thrust; Bench → DB bench; Lat pulldown → pull-up.

## 7. Demo videos
- Short looping MP4 per exercise and per ladder step: 3D skeleton figure, studio lighting, consistent camera rules, 2-4 s loop.
- Lazy-loaded; cached for offline after first view.

## 8. Data
- IndexedDB (fallback localStorage). Entities: settings, workouts, sets, bodyweight, ladder levels.
- Export: one JSON file (also CSV of sets). Import merges by id.

## 9. Feel
- Soft, rounded, tactile UI; spring animations on tick, PR, timer; haptics where available; respects reduced motion; dark and light themes.

## 10. Test cases
1. Tick a set → rest timer starts with the exercise's rest time.
2. Next set is a drop set → timer does not start.
3. Lock the phone 60 s during rest → timer shows correct remaining time on return.
4. Tick a set heavier than all previous → PR toast appears once.
5. Finish workout → appears in history with duration, volume, sets.
6. Week 7 → main lifts show 5 sets of 3-5.
7. Export then wipe then import → identical history.
8. Airplane mode after first load → app opens and logs a workout.
9. Replace an exercise mid-workout → logged sets stay under the new exercise.
10. Ladder advance → next step shown, home skill progress updates.
