# Fitness App - Product Requirements Guide (v2.0)

## 1. Executive Summary
The Fitness App is a mobile-first workout platform designed for dynamic training optimization [cite: 5]. Unlike passive loggers, it uses biometrics, historical performance, and **Rate of Perceived Exertion (RPE)** to adjust training volume and intensity in real-time [cite: 6]. It utilizes a hybrid architecture of a deterministic rules engine and an LLM coaching layer to help users break plateaus [cite: 7].

### Core Value Propositions [cite: 8]:
* **Personalized Plans**: AI-generated periodized programs based on goals and biometrics [cite: 9].
* **Offline-First Logging**: Log workouts and metrics without an active connection [cite: 10].
* **Visual Analytics**: Track weight and strength trends with data-driven dashboards [cite: 11].
* **AI Coaching**: Receive intelligent recommendations and auto-regulation for muscle growth [cite: 12, 13].

---

## 2. Scope & Target Audience
### MVP Scope Boundaries
* **In-Scope**: Authentication (Supabase), biometric onboarding, LLM-assisted plan generation, offline-first logging, progress dashboards, and the rules engine for auto-regulation [cite: 22-30].
* **Out-of-Scope**: Wearable integrations (Apple Health/Google Fit), social features, in-app video form analysis, nutrition tracking, and paywall implementation [cite: 31-36].

### Target Personas [cite: 38]
| Persona | Description | Primary Pain Point |
| :--- | :--- | :--- |
| **The Plateaued Lifter** | Intermediate (1-3 yrs experience) | Static programs no longer produce results |
| **The Busy High-Performer** | Professionals (45-75 min sessions) | No time to optimize their own programming |
| **The Data-Driven Athlete** | Analytics-minded users | No tool correlates biometrics with performance |

---

## 3. Core Functional Features
### 3.1 Biometric Onboarding [cite: 46-49]
Onboarding must be completed in under 3 minutes. Required fields for plan generation include:
* **Demographics**: Name, Age, Height, Current Weight.
* **Goals**: Goal Weight and Fitness Goal (Muscle Gain, Fat Loss, Strength, Recomposition, or General Fitness).
* **Constraints**: Experience Level, Workout Frequency (2-6 days), Session Duration, and Equipment Access (Full Gym, DBs, Barbell, or Bodyweight).

### 3.2 Personalized Plan Generation [cite: 56-60]
The system selects a "Split" based on frequency and goals:
* **2-3 Days**: Full Body focus.
* **4 Days**: Upper/Lower split.
* **5-6 Days**: Push/Pull/Legs (PPL) variations.

### 3.3 Mandatory Session Structure [cite: 76-77]
To prevent "junk volume," every session follows a strict deterministic slot system:
1. **Slot 1**: Primary Compound Lift (e.g., Squat, Bench).
2. **Slot 2**: Secondary Compound Lift (e.g., RDL, Incline Press).
3. **Slots 3–5**: Accessory Movements (2–4 total).
4. **Slot 6/7**: Optional Isolation or Core work.

---

## 4. The AI Optimization Engine
The app uses a two-layer system: a **Rules Engine** for numerical decisions and an **LLM Layer** for natural language coaching [cite: 120].

### Key Auto-Regulation Rules:
* **Progressive Overload**: If RPE ≤ 7 and targets are met for 2 sessions, increase load by 1.25% to 5% based on experience [cite: 126].
* **Plateau Detection**: If estimated 1RM does not increase for 3 consecutive sessions, trigger a **Deload Protocol** (40% volume reduction, 15-20% weight reduction) [cite: 130, 137].
* **Volume Validator**: A deterministic layer that ensures users don't exceed or fall below weekly set targets per muscle group (e.g., 12-20 sets for muscle gain) [cite: 146-152].

---

## 5. Technical & Offline Architecture
### Offline-First Strategy [cite: 221-226]
* **Local Storage**: All logging writes to local **Expo SQLite** first.
* **Sync Strategy**: Uses "Last-Write-Wins" for user-generated data. Syncing occurs on app launch, foregrounding, or manually [cite: 231-234].
* **Reliability**: LLM coaching is supplemental; if the API is down, the app falls back to raw Rules Engine text to ensure the user is never blocked [cite: 140-144].

### Tech Stack [cite: 247]
* **Frontend**: React Native (Expo SDK 54).
* **Database/Auth**: Supabase (PostgreSQL) & Supabase Auth.
* **AI**: Gemini (Primary) via Supabase Edge Functions.

---

## 6. Privacy & Compliance [cite: 253]
* **Data Minimization**: PII (Email/Name) is never sent to the LLM. Coaching notes inject the user's name client-side [cite: 265].
* **Compliance**: Designed for GDPR and CCPA readiness, including data export/deletion tools and a medical disclaimer [cite: 257-263].


3. Functional Requirements
Feature	Description	Priority
Biometric Onboarding	Collection of age, weight, body fat %, experience level, and equipment access	P0
Offline-First Logging	Log sets, reps, weight, and RPE without an active internet connection. Full sync strategy required.	P0
Smart Exercise Library	Searchable DB of exercises with image guides and muscle group tags	P0
AI Routine Generator	LLM creates a 4-12 week training block based on onboarding data with split logic rules	P1
Auto-Regulation Engine	Deterministic rules adjust next session weight/reps based on RPE and performance history	P1
Weekly AI Check-in	LLM interprets soft data (soreness, fatigue) to recommend deloads or exercise swaps	P2
Progress Dashboard	Visual trends for weight, strength, PBs, consistency streak	P1

 
4. Core Features (MVP)
4.1 User Authentication
Users must be able to sign up with email/password, log in securely, reset their password via email link, and remain signed in across app restarts.
Technical: Use Supabase Auth. Configure session tokens to persist for 30 days using Supabase's built-in refresh token mechanism. Support future biometric unlock (Face ID / fingerprint) via Expo LocalAuthentication — this unlocks the app session but does not replace Supabase Auth.

4.2 User Onboarding
Collect user profile and training goals. Onboarding must be completable in under 3 minutes. All fields except Gender are required to generate a valid workout plan.
Field	Type	Required	Notes
Full Name	Text	Yes	Display name only
Age	Integer	Yes	Used to adjust recovery volume recommendations
Gender	Select	No	Used for baseline strength norms only
Height	Number (cm or ft/in)	Yes	Used for BMI reference
Current Weight	Number (kg or lb)	Yes	Seed value for weight tracking
Goal Weight	Number (kg or lb)	Yes	Used to set caloric context in AI prompts
Body Fat %	Number	No	Improves AI plan personalization if provided
Fitness Goal	Select (5 options)	Yes	Drives plan structure — see below
Experience Level	Select	Yes	Beginner / Intermediate / Advanced
Workout Frequency	Integer (days/week)	Yes	2-6 days
Available Session Duration	Select	Yes	30 / 45 / 60 / 90+ mins
Equipment Access	Multi-select	Yes	Full Gym / Dumbbells / Barbell Only / Bodyweight

Fitness Goal Options:
•	Muscle Gain — hypertrophy-focused volume (10-20 sets/muscle group/week)
•	Fat Loss — maintenance or slight caloric context, higher rep ranges
•	Strength — lower reps (3-6), higher intensity, strength-specific periodization
•	Body Recomposition — moderate volume, moderate intensity
•	General Fitness — balanced program, prioritizes consistency over specialization

4.3 Personalized Workout Plan Generator
EXPANDED — Previously lacked split selection logic and equipment constraint handling.

The plan generator uses a rule-based decision tree to select split type, then passes structured parameters to the LLM for exercise selection and periodization.

Split Selection Logic
Frequency (days/week)	Goal: Strength / Muscle Gain	Goal: Fat Loss / General Fitness
2 days	Full Body x2	Full Body x2
3 days	Full Body x3 or Push/Pull/Legs	Full Body x3
4 days	Upper/Lower Split	Upper/Lower or Full Body x4
5 days	Push/Pull/Legs + 2 Upper	PPL + 2 Cardio-optional
6 days	PPL x2 (Beginner: reduce to 4)	PPL + 1 Active Recovery

Equipment Constraint Rules
•	Full Gym: No restrictions. Default to barbell compound lifts.
•	Dumbbells Only: Replace barbell compounds with dumbbell equivalents (e.g., Barbell Squat -> Goblet Squat or DB Bulgarian Split Squat).
•	Barbell Only: Omit isolation exercises requiring cable machines or machines.
•	Bodyweight: Use progressive calisthenics progressions (e.g., push-up -> archer push-up -> pseudo planche).

LLM Prompt Structure
The following structured input is sent to the LLM to generate exercise selection:
{
  "split_type": "Upper/Lower",
  "goal": "muscle_gain",
  "experience_level": "intermediate",
  "frequency": 4,
  "session_duration_mins": 60,
  "equipment": ["full_gym"],
  "constraints": [],
  "block_length_weeks": 8,
  "periodization": "linear"
}

Output Requirements
The system must generate for each session: split label, exercises (with sets, reps, rest periods), target RPE per exercise, and a 4-12 week progression scheme with explicit weekly load targets.

 
4.3.1 Exercise Composition Rules
NEW — Without these constraints, the LLM may generate junk volume (e.g., 5 chest exercises in one session). These rules are enforced deterministically before the LLM receives the generation prompt.

Every generated session must pass a composition check before being accepted. The check runs server-side in the plan generation Edge Function. A session that fails is rejected and regenerated (max 3 retries before returning an error to the client).

Mandatory Session Structure
Slot	Role	Count	Examples
Slot 1	Primary compound lift	Exactly 1	Barbell Squat, Deadlift, Bench Press, Overhead Press, Barbell Row
Slot 2	Secondary compound lift	Exactly 1	Romanian Deadlift, Incline DB Press, Weighted Pull-Up, DB Row
Slots 3–5	Accessory movements	2–4 total	Leg Press, Cable Row, Lat Pulldown, Face Pull, Dip
Slot 6 (optional)	Isolation movement	Max 1 per session	Bicep Curl, Tricep Pushdown, Lateral Raise, Leg Curl
Slot 7 (optional)	Core / stabilisation	Max 1 per session	Plank, Ab Wheel, Pallof Press

Muscle Head Isolation Cap
No more than 1 isolation movement per muscle head per session. A 'muscle head' is defined as a distinct sub-region that can be independently targeted.
Muscle Group	Muscle Heads	Max Isolations / Session
Chest	Upper (clavicular), Mid/Lower (sternal)	1 total (not 1 per head)
Shoulders	Front delt, Side delt, Rear delt	1 total
Biceps	Long head, Short head	1 total
Triceps	Long head, Lateral head, Medial head	1 total
Quadriceps	Counted as 1 group for isolation cap	1 total
Hamstrings	Counted as 1 group for isolation cap	1 total

Session Templates by Split Type
The following templates define the mandatory slot-filling order for each split. The LLM must fill exercises into these slots — it may not add or remove slots.

Upper Body Day
Slot	Movement	Muscle Focus
1 — Primary Compound	Horizontal push or pull	Chest or Back (alternate each Upper session)
2 — Secondary Compound	Opposite of Slot 1 (pull if Slot 1 is push)	Back or Chest
3 — Accessory	Vertical pull	Lats / Upper Back
4 — Accessory	Shoulder compound or accessory	Deltoids
5 — Accessory	Arm movement	Biceps or Triceps (not both)
6 — Isolation (optional)	Rear delt or lateral raise	Rear / Side delt
7 — Core (optional)	Anti-rotation or flexion	Core

Lower Body Day
Slot	Movement	Muscle Focus
1 — Primary Compound	Knee-dominant squat pattern	Quads / Glutes
2 — Secondary Compound	Hip-dominant hinge pattern	Hamstrings / Glutes
3 — Accessory	Unilateral leg movement	Quads or Hamstrings
4 — Accessory	Glute isolation or abductor	Glutes / Abductors
5 — Isolation (optional)	Leg curl or leg extension	Hamstrings or Quads (not both)
6 — Core (optional)	Loaded carry or plank variant	Core

Push Day
Slot	Movement	Muscle Focus
1 — Primary Compound	Flat or incline barbell/DB press	Chest
2 — Secondary Compound	Overhead press (barbell or DB)	Shoulders
3 — Accessory	Second chest angle (incline if Slot 1 flat, vice versa)	Chest
4 — Accessory	Lateral raise variation	Side delts
5 — Accessory	Tricep compound (close-grip bench, dip)	Triceps
6 — Isolation (optional)	Cable tricep pushdown or overhead extension	Triceps long head

Pull Day
Slot	Movement	Muscle Focus
1 — Primary Compound	Vertical pull (pull-up, lat pulldown)	Lats
2 — Secondary Compound	Horizontal pull (barbell row, cable row)	Mid-back / Rhomboids
3 — Accessory	Second back angle (chest-supported row or meadows row)	Upper Back
4 — Accessory	Rear delt or face pull	Rear delts / External rotators
5 — Accessory	Bicep compound (chin-up, drag curl)	Biceps
6 — Isolation (optional)	Dumbbell curl variation	Biceps (one head only)

Composition Validation Pseudo-Code
function validateSessionComposition(session):
  compounds = session.exercises.filter(e => e.is_compound)
  isolations = session.exercises.filter(e => !e.is_compound)
 
  assert compounds.length >= 2          // must have at least 2 compounds
  assert compounds[0].is_primary == true // first must be primary compound
  assert isolations.length <= 1          // max 1 isolation per session
  assert session.exercises.length <= 7   // max total exercises per session
 
  // Muscle head isolation cap
  muscle_heads_isolated = isolations.map(e => e.muscle_head_primary)
  assert muscle_heads_isolated == unique(muscle_heads_isolated)
 
  // No duplicate muscle heads in compounds
  compound_primaries = compounds.map(e => e.muscle_group_primary)
  assert no_more_than_2_of_same(compound_primaries)
 
  return VALID

4.4 Workout Logging
UPDATED — RPE scale now formally defined. This is the most critical feature.

RPE Scale Definition
The app uses the RPE 1-10 scale (Rate of Perceived Exertion). All UI labels, prompts, and AI interpretations must use this definition:
RPE	Description	Reps Left in Tank
10	Maximum effort. Could not do another rep.	0
9	Could have done 1 more rep.	1
8	Could have done 2 more reps.	2
7	Could have done 3 more reps.	3
6	Could have done 4+ reps. Moderate effort.	4+
5 and below	Very light. Used for warm-ups and deload sessions.	5+

Note: RPE is logged per set, not per exercise. The rules engine uses the RPE of the LAST working set as the primary signal.

Required Logging Fields
•	Exercise (linked to exercise_id from exercises table)
•	Weight used (kg or lb, stored internally in kg)
•	Reps completed
•	Sets completed
•	RPE per set (integer 1-10, optional but strongly encouraged via UI nudge)
•	Notes (free text, optional)
•	Workout completion timestamp

4.5 Weight Tracking
•	Daily weight logging with timestamp
•	7-day rolling average calculation (smooths daily fluctuation)
•	Weight trend graph: line chart, 4-week default view with 12-week option
•	Goal weight displayed as horizontal reference line on graph
•	Weekly summary card: average weight, delta vs prior week

4.6 Progress Dashboard
Display progress visually across four metric categories:
Metric	Chart Type	Data Source
Weight Trend	Line chart	weight_logs (rolling 7-day avg)
Strength Progress per Exercise	Line chart (selectable)	exercise_logs.weight x reps (estimated 1RM)
Total Workouts Completed	Bar chart (weekly)	workout_sessions.completed = true
Personal Bests	List (most recent PB per exercise)	exercise_logs (max e1RM)
Workout Consistency Streak	Calendar heatmap	workout_sessions.date

4.7 AI Optimization Overview
The optimization system uses two distinct layers that work in sequence: a deterministic rules engine that identifies issues and calculates adjustments, and an LLM coaching layer that converts rule outputs into personalized natural language guidance. The LLM layer never makes the underlying numerical decision — it only interprets.

 
5. AI Optimization Logic
5.1 Rules Engine
EXPANDED — Added edge cases, RPE-too-low handling, deload protocol, and volume adjustment definitions.

Rule 1: Progressive Overload
IF last_set_rpe <= 7 AND target_reps_achieved
   FOR 2 consecutive sessions of the same exercise:
   THEN increase load:
     Beginner: +5% (rounds to nearest 2.5kg)
     Intermediate: +2.5%
     Advanced: +1.25%

Rule 2: Under-Stimulation (RPE Too Low)
IF last_set_rpe <= 5
   FOR 2 consecutive sessions of the same exercise:
   THEN increase load by +5% regardless of experience level
   AND flag for LLM coaching note: 'exercise may be under-loaded'

Rule 3: Plateau Detection
IF performance (estimated 1RM) has not increased
   OR has decreased
   FOR 3 consecutive sessions of the same exercise:
   THEN flag: PLATEAU
   AND trigger: Deload Protocol (see Rule 5)
 
Performance = Weight x (1 + Reps / 30)  [Epley 1RM formula]

Rule 4: Volume Adjustment
A muscle group is flagged as 'underperforming' if the average RPE across all exercises for that muscle group falls below 6.5 for two consecutive weeks, OR if estimated 1RM across those exercises has not increased for 3 weeks.
IF muscle_group.avg_rpe_last_2_weeks < 6.5
   OR muscle_group.e1rm_stagnant FOR 3 weeks:
   THEN add 1 additional set per exercise for that muscle group
   (capped at +3 sets total above baseline per week)
 
IF muscle_group.avg_rpe_last_2_weeks > 9
   FOR 2 consecutive weeks:
   THEN reduce sets by 1 per exercise for that muscle group
   (floor: minimum sets per plan template)

Rule 5: Deload Protocol
NEW — Deload parameters were previously undefined. This establishes the exact protocol.

Triggered by: Plateau Detection (Rule 3) OR user manually requests deload via check-in. Duration: 1 week. Parameters:
Parameter	Deload Value	Notes
Training Volume	40% reduction	Keep same split; cut sets by ~40% per session
Intensity (Load)	Reduce working weight by 15-20%	Keep reps same — this should feel easy
RPE Target	RPE 4-6	Explicitly communicate this to user
Session Duration	No change	Deload is not a rest week; maintain frequency
Post-Deload Return	Resume at 90% of pre-deload working weight	Reassess after first session back

Rule 6: LLM Unavailability Fallback
NEW — Defines system behavior when the LLM API is unreachable or returns an error.

If the LLM API call fails (timeout, error, rate limit), the system must:
•	Display the rules engine output directly as a plain text summary (no styling or coaching language)
•	Example fallback message: 'Load increase applied to Bench Press (+2.5%). Plateau detected on Squat. Deload week recommended.'
•	Log the failed LLM call with error code for monitoring
•	NOT block the user from logging or viewing their workout — LLM output is supplemental, never blocking
•	Retry the LLM call silently in background; surface the coaching note when it succeeds

 
5.2 Weekly Muscle Volume Validator
NEW — The LLM may generate plans with wildly unbalanced volume (e.g. 24 chest sets, 6 leg sets per week). This deterministic post-generation layer catches and corrects all volume violations before the plan is saved.

The Volume Validator runs immediately after plan generation and before the plan is persisted to the database. It is not an LLM step — it is a pure deterministic calculation. If the plan fails validation, it is auto-corrected (not regenerated from scratch).

Volume Targets by Goal
Muscle Group	Muscle Gain (sets/week)	Strength (sets/week)	Fat Loss / General (sets/week)
Chest	12–20	8–12	10–16
Back (lats + mid-back)	14–22	10–14	10–18
Shoulders (all heads)	12–20	8–12	10–16
Biceps	10–16	6–10	8–12
Triceps	10–16	8–12	8–12
Quadriceps	12–20	8–16	10–16
Hamstrings	10–16	8–12	8–14
Glutes	12–20	8–12	10–16
Calves	8–16 (optional)	6–10	6–12
Core	8–16	6–10	8–14

Source: Targets derived from Israetel et al. (2019) MEV/MAV/MRV framework. The validator enforces the range for the user's selected goal.

Validator Logic
function validateWeeklyVolume(plan, goal):
  targets = VOLUME_TARGETS[goal]
  weekly_sets = aggregateSetsPerMuscleGroup(plan)
 
  for each muscle_group in weekly_sets:
    actual = weekly_sets[muscle_group]
    min_target = targets[muscle_group].min
    max_target = targets[muscle_group].max
 
    if actual < min_target:
      flag UNDER_VOLUME
      auto_correct: add sets to existing exercises
                    (prefer adding sets to accessory slots first)
 
    if actual > max_target:
      flag OVER_VOLUME
      auto_correct: remove sets from accessory and isolation slots first
                    (never remove sets from primary compound)
 
  if any flags after auto_correct still violate bounds:
    log WARNING + surface to LLM for coaching note
    // Edge case: very high frequency plans may need split restructure

Auto-Correction Priority Order
When adding or removing sets to fix volume violations, the validator follows this priority order to preserve training quality:
Operation	Priority Order (1 = first to modify)
Remove sets (over-volume)	1. Isolation slots  2. Accessory slots (lowest RPE history)  3. Secondary compound sets  4. Never: Primary compound
Add sets (under-volume)	1. Add sets to existing accessory  2. Add new accessory exercise  3. Add sets to secondary compound  4. Never: add exercises beyond session slot cap

Validator Output Schema
{
  "status": "corrected",  // "valid" | "corrected" | "failed"
  "violations": [
    {
      "muscle_group": "chest",
      "actual_sets": 24,
      "target_range": [12, 20],
      "correction": "removed 4 sets from cable fly and machine press"
    },
    {
      "muscle_group": "hamstrings",
      "actual_sets": 6,
      "target_range": [10, 16],
      "correction": "added 2 sets to Romanian Deadlift, added Leg Curl 3x12"
    }
  ],
  "corrected_plan": { ... }
}

Ongoing Volume Tracking (Post-Plan)
After plan generation, the volume validator continues to run weekly as part of the Auto-Regulation Engine. It recalculates actual logged sets (not planned sets) to detect drift in volume balance as the user progresses.
-- Weekly volume query (run every Sunday)
SELECT
  e.muscle_group_primary,
  COUNT(el.id) AS sets_logged_this_week
FROM exercise_logs el
JOIN exercises e ON el.exercise_id = e.id
JOIN workout_sessions ws ON el.session_id = ws.id
WHERE ws.user_id = :user_id
  AND ws.date >= date_trunc('week', CURRENT_DATE)
  AND ws.completed = true
GROUP BY e.muscle_group_primary

5.3 Progression Template Library
NEW — The LLM must not invent a new periodization scheme for every user. It selects from this library of deterministic templates and fills in exercises. This ensures consistent, evidence-based programming.

The Progression Template Library is a set of pre-defined week-by-week volume and intensity blueprints. Plan generation works as follows: (1) Select template based on user goal and experience level. (2) LLM fills exercises into template slots. (3) Volume Validator checks output. The template defines sets, reps, and load progression — not exercises.

Template 1: Linear Hypertrophy (Beginner–Intermediate, Muscle Gain)
Week	Sets x Reps	Target RPE	Load vs Week 1	Notes
1	3 x 10	RPE 7	Baseline	Learn movement. Establish working weight.
2	3 x 11	RPE 7–8	Same load	One extra rep per set.
3	3 x 12	RPE 8	Same load	Push to top of rep range.
4 (Overload)	3 x 10	RPE 7–8	+2.5–5% load	Reset reps. New baseline weight.
5	4 x 10	RPE 7	+2.5% from Week 4	Add a set. Reduce load slightly.
6	4 x 11	RPE 7–8	Same as Week 5	
7	4 x 12	RPE 8	Same as Week 5	
8 (Deload)	2 x 10	RPE 4–6	-15% from Week 7 load	Recovery week. Maintain frequency.

Template 2: Strength Block (Intermediate–Advanced, Strength Goal)
Week	Sets x Reps	Target RPE	Load vs Week 1	Notes
1	5 x 5	RPE 7–8	Baseline (75–80% e1RM)	Establish 5RM working weight.
2	5 x 5	RPE 8–9	+2.5% load	Same reps, heavier load.
3	6 x 3	RPE 8–9	+5% from Week 1	Rep drop, intensity peak.
4 (Deload)	3 x 5	RPE 5–6	-20% from Week 3 load	Volume and intensity both cut.
5	4 x 4	RPE 8	+5% from Week 2	New cycle baseline, heavier.
6	4 x 4	RPE 8–9	+2.5%	
7	5 x 3	RPE 9	+7.5% from Week 5	Peak week.
8 (Deload)	3 x 3	RPE 5	-25% from Week 7 load	Full recovery before testing.

Template 3: Hypertrophy Wave (Intermediate, Muscle Gain — 12 weeks)
Phase	Weeks	Sets x Reps	Target RPE	Rationale
Accumulation	1–4	3 x 12–15	RPE 7–8	Build base volume, practice patterns
Intensification	5–8	4 x 8–10	RPE 8–9	Increase load, reduce reps
Peak	9–11	5 x 5–6	RPE 8–9	High intensity, lower volume
Deload	12	2 x 10	RPE 4–5	Full recovery before next block

Template 4: Recomposition / General Fitness (Beginner, Any Goal)
Week	Sets x Reps	Target RPE	Notes
1–2	2 x 12	RPE 6–7	Focus on technique. Loads are intentionally conservative.
3–4	3 x 12	RPE 7	Add one set per exercise.
5–6	3 x 10	RPE 7–8	Slightly heavier. Drop 2 reps.
7–8	3 x 12	RPE 7–8	Same load as Weeks 5–6, push reps back up.
9 (Deload)	2 x 10	RPE 4–5	Recovery week.

Template Selection Logic
function selectTemplate(goal, experience_level, block_length_weeks):
 
  if goal == 'strength':
    return TEMPLATE_STRENGTH_BLOCK  // Template 2
 
  if goal == 'muscle_gain':
    if experience_level == 'beginner':
      return TEMPLATE_LINEAR_HYPERTROPHY  // Template 1
    if experience_level == 'intermediate':
      if block_length_weeks >= 10:
        return TEMPLATE_HYPERTROPHY_WAVE  // Template 3
      else:
        return TEMPLATE_LINEAR_HYPERTROPHY
    if experience_level == 'advanced':
      return TEMPLATE_HYPERTROPHY_WAVE
 
  if goal in ['fat_loss', 'recomposition', 'general']:
    return TEMPLATE_RECOMPOSITION  // Template 4
 
  return TEMPLATE_LINEAR_HYPERTROPHY  // safe default

Template Constraints for LLM
When passing a selected template to the LLM for exercise filling, the following constraints are injected into the system prompt:
•	You must not change the sets, reps, or RPE targets defined in the template.
•	You must not add additional sets or exercises beyond the session composition slots (see Section 4.3.1).
•	You may suggest exercise substitutions based on equipment, but the template structure is fixed.
•	If the user has a previous plan on record, prioritise exercise continuity — do not rotate to completely new exercises unless the previous exercise was flagged as plateaued.

5.4 LLM Coaching Layer
The LLM receives structured rule output — from the Rules Engine (5.1), the Volume Validator (5.2), or the Progression Templates (5.3) — and converts it into a personalized coaching message. The LLM does not recalculate or override any rule output; it only interprets.

Input Schema
{
  "user": {
    "name": "Alex",
    "experience_level": "intermediate",
    "goal": "muscle_gain"
  },
  "triggered_rules": [
    {
      "exercise": "Bench Press",
      "rule": "plateau",
      "sessions_stagnant": 3,
      "action": "deload",
      "deload_params": { "volume_cut": 0.40, "weight_cut": 0.175 }
    },
    {
      "exercise": "Squat",
      "rule": "progressive_overload",
      "new_weight_kg": 102.5
    }
  ]
}

Example Output
"Hey Alex — your squat is trending in the right direction; bumping
 it up to 102.5kg this session. On the bench, though, three sessions
 at the same weight is your body telling you it needs a reset.
 This week: cut your pressing volume by 40% and drop the load
 slightly — think RPE 4-5. You'll come back stronger next week."

LLM System Prompt Requirements
•	Persona: Experienced, direct strength coach. Not a cheerleader.
•	Tone: Concise, actionable, personal (use the user's name)
•	Never contradict the rule output — only interpret it
•	Max response length: 80 words per coaching note
•	Include the specific numbers from the rule output (weight, % change)
