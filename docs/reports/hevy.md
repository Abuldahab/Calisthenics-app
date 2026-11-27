# Hevy: feature findings (public sources only)

Sources: hevyapp.com feature pages, help.hevyapp.com articles, App Store listing. No app internals were inspected.

## Logging a workout
- CONFIRMED: A workout is started from a routine or empty; exercises can be added, removed, reordered and replaced during the session. (hevyapp.com/?p=10398)
- CONFIRMED: Each set row records the load and reps (or duration) and is marked complete with a tick. (track-workouts)
- CONFIRMED: Four set types: normal (default), warm-up, drop, failure; changed by tapping the set number. (help: set types)
- CONFIRMED: Previous values from the last time the exercise was done are shown next to each set; a setting chooses "any session" vs "same routine". (workout-settings)
- CONFIRMED: Notes per exercise. Supersets and giant sets group 2+ exercises back to back. (help: supersets)
- CONFIRMED: RPE can be logged. (features list)
- CONFIRMED: Workout timer tracks session duration and can be paused/adjusted. (help section)
- CONFIRMED: Warm-up set calculator (percentage based) and plate calculator exist. (workout-settings, features)
- CONFIRMED: Bodyweight, assisted bodyweight and weighted bodyweight exercise types are handled differently for volume. (help section)

## Rest timer
- CONFIRMED: Per-exercise rest time, starts when a set is marked complete, notifies at zero; can be off per exercise; default set in settings. (exercise-programming-options, track-workouts)
- CONFIRMED: Timer does not start if the next set is a drop set. (help: set types)
- CONFIRMED: Sound and volume options for timer and set tick. (workout-settings)

## Records and stats
- CONFIRMED: Per exercise: heaviest weight, true or projected 1RM, best set volume, best session volume, most reps; graph of history. (gym-performance, help PRs)
- CONFIRMED: Live PR notification during the workout. (live-pr)
- CONFIRMED: Set records table: best weight for each rep count. (gym-progress)
- CONFIRMED: Muscle group charts, sets per muscle per week, consistency/streaks, body measurements and photos. (features)
- INFERRED: 1RM projection uses a standard rep-based formula (exact formula UNKNOWN). We will use Epley.

## Library
- CONFIRMED: Exercise library with "How to" instructions and demo animation; custom exercises with equipment, primary/secondary muscles, type. (exercise-performance, help supersets article)

## Not in scope for Tara
Social feed, coach platform, leaderboards, Strava, heart rate, widgets (not possible or not wanted in a personal PWA).
