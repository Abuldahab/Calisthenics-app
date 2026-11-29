# Tara game layer: spec (behavior only)

## Data
- Everything is worked out again from `ST.logs`, `ST.events` and `ST.body`, so old workouts count too and nothing can drift. Only spending and claims are stored, in `ST.game`.
- `ST.events`: `{t, type:'advance', lad, i}` is written whenever a ladder step goes up.
- `ST.game`: `{spent, shields, claims:{questId: true}, owned:{itemId:true}, frame, accent}`.

## Experience (XP)
- Working set: 10. Warm-up set: 2. A skill-ladder set: 15. A weighted set also gets kg×reps/100, up to +20 more.
- Cardio item: 3 per minute, or 25 per interval round.
- Finished workout: 50. Each new record: 40. Ladder step cleared: 150. Ladder finished (boss): 600.
- Claimed daily quest: 30. Claimed weekly challenge: 200.
- Placement at first launch: 120 for every ladder step already behind the user. This counts for the bars track only.

## Player level
- Going from level L to L+1 costs 100 + 40·L XP.
- Gold: 50 per level-up, 120 per track division-up, 400 per track tier-up, 200 per 5 streak days, 20 per daily quest, 150 per weekly challenge, and 100 per ladder step.

## Tracks
- Bars: ladder sets, and library exercises marked as calisthenics (those with gear `pullup`, `dipbars`, `smith` and bodyweight).
- Iron: weighted gym sets. Road: cardio.
- Tiers: Bronze, Silver, Gold, Platinum, Diamond. Each tier has divisions III, II and I, so 15 steps in all.
- The XP for division k (0..14) is round(250·1.3^k).
- Diamond I is the cap. Past it, extra XP shows as "+N".

## Streak
- Counts planned training days in a row that were done (a log on that date). Rest days and the current day, if not yet trained, never break it.
- A missed planned day uses up a shield if one is owned. If none is owned, the streak resets.
- A shield costs 300 gold. You can hold at most 2.

## Daily quests (3 a day, picked from the date)
- On a training day: finish today's workout; log at least 12 working sets; beat or match the suggested weight on one exercise (a record also counts).
- On a rest day: log body weight; walk (tick by hand); check the plan for tomorrow (opens the day).
- Each one has a claim button once it is done. You can claim it on that date only.

## Weekly challenge (rotates by week number)
- Train 4 times; 60 working sets; 2 records; all planned skill-ladder slots done.

## Achievements (badge, plus a frame for some)
- First workout, 10, 25, 50 and 100 workouts, first record, 10 records, streak 5/10/20, any ladder finished, three ladders finished, player level 10/25, a track at Gold, a track at Diamond, bench press = body weight, squat = 1.5× body weight.

## Shop (gold)
- Streak shield 300. Frames: bronze free, ember 500, steel 800, gold 1500 (needs the level-10 achievement), diamond 3000 (needs a Diamond track). Accent colours: 3 options at 400 each.

## Journey map ("الرحلة")
- One vertical map. Each skill ladder is a world, in program order. Each step is a level node: done (crown), current (glowing, pulsing, shows "here"), locked (dim padlock). The last node is the boss (large).
- Tapping a node opens that step on the ladder page. Worlds switched out for gear reasons show their alternative, with a note.
- At the top: the 12-week block as chapters 1-12. The current week is lit. Weeks 6 and 12 are test bosses.

## Celebrations
- Level-up, division-up and tier-up, ladder cleared and achievement unlocked are put in a queue. Each shows a full-screen card with animation, then fades.
- A share card draws the player card on a canvas, 1080×1920. Share uses the share sheet when there is one, and downloads the image otherwise.

## Test cases
1. With no logs, the player is level 1 with only the placement XP, and bars sits at the tier the placement gives.
2. Logging and finishing a workout with 10 working sets adds 10×10 + 50 XP, plus the weighted bonus.
3. The level formula: going from level 1 to 2 costs 140 XP.
4. Crossing a level shows the level-up celebration once and pays 50 gold.
5. A missed planned day with a shield keeps the streak and uses up the shield.
6. A daily quest can't be claimed until it is done, and can be claimed only once.
7. Buying an item with too little gold is refused with a message.
8. The journey map shows the current ladder step as "current", and every earlier step as done.
9. Advancing a ladder writes an event, adds 150 XP and 100 gold, and shows a celebration.
10. The share card downloads or shares a PNG without errors.
