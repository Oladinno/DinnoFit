CREATE TABLE IF NOT EXISTS exercises (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  muscle_group_primary TEXT,
  muscle_head_primary TEXT,
  is_compound BOOLEAN,
  equipment TEXT
);

CREATE TABLE IF NOT EXISTS workout_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  goal TEXT,
  split_type TEXT,
  block_length_weeks INTEGER,
  created_at TIMESTAMPTZ DEFAULT now(),
  active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS workout_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  plan_id UUID REFERENCES workout_plans(id),
  user_id UUID REFERENCES auth.users(id),
  name TEXT,
  day_number INTEGER,
  date TIMESTAMPTZ,
  completed BOOLEAN DEFAULT false,
  duration_mins INTEGER
);

CREATE TABLE IF NOT EXISTS exercise_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES workout_sessions(id),
  exercise_id UUID REFERENCES exercises(id),
  slot_number INTEGER,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS set_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  exercise_log_id UUID REFERENCES exercise_logs(id),
  set_number INTEGER,
  target_reps INTEGER,
  target_rpe INTEGER,
  actual_reps INTEGER,
  weight NUMERIC,
  rpe INTEGER,
  completed BOOLEAN DEFAULT false
);

-- Note: We also have the profiles table from before.
-- Let's make sure it's defined here just in case.
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  name TEXT,
  age INTEGER,
  height NUMERIC,
  current_weight NUMERIC,
  goal_weight NUMERIC,
  fitness_goal TEXT,
  experience_level TEXT,
  workout_frequency INTEGER,
  equipment_access TEXT,
  updated_at TIMESTAMPTZ
);
