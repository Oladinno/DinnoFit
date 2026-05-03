import * as SQLite from 'expo-sqlite';
import { EXERCISE_LIBRARY } from '../constants/exerciseLibrary';

let db: SQLite.SQLiteDatabase | null = null;

export const getDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('dinnofit.db');
  }
  return db;
};

export const initDB = async () => {
  const database = await getDB();
  
  // Create User Profile / Biometrics table
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS UserProfile (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      age INTEGER,
      height REAL,
      currentWeight REAL,
      goalWeight REAL,
      fitnessGoal TEXT,
      experienceLevel TEXT,
      workoutFrequency INTEGER,
      sessionDuration INTEGER,
      equipmentAccess TEXT,
      updatedAt INTEGER
    );

    CREATE TABLE IF NOT EXISTS Exercises (
      id TEXT PRIMARY KEY,
      name TEXT,
      muscle_group_primary TEXT,
      muscle_head_primary TEXT,
      is_compound INTEGER,
      equipment TEXT
    );

    CREATE TABLE IF NOT EXISTS WorkoutPlans (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      goal TEXT,
      split_type TEXT,
      block_length_weeks INTEGER,
      created_at INTEGER,
      active INTEGER
    );

    CREATE TABLE IF NOT EXISTS WorkoutSessions (
      id TEXT PRIMARY KEY,
      plan_id TEXT,
      user_id TEXT,
      name TEXT,
      day_number INTEGER,
      date INTEGER,
      completed INTEGER,
      duration_mins INTEGER
    );

    CREATE TABLE IF NOT EXISTS ExerciseLogs (
      id TEXT PRIMARY KEY,
      session_id TEXT,
      exercise_id TEXT,
      slot_number INTEGER,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS SetLogs (
      id TEXT PRIMARY KEY,
      exercise_log_id TEXT,
      set_number INTEGER,
      target_reps INTEGER,
      target_rpe INTEGER,
      actual_reps INTEGER,
      weight REAL,
      rpe INTEGER,
      completed INTEGER
    );
  `);

  const countResult = await database.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM Exercises');
  if (countResult && countResult.count === 0) {
    await seedExercises(database);
  }

  console.log('Database initialized successfully.');
};

export const seedExercises = async (database: SQLite.SQLiteDatabase) => {
  console.log('Seeding exercises...');
  const statement = await database.prepareAsync(
    `INSERT INTO Exercises (id, name, muscle_group_primary, muscle_head_primary, is_compound, equipment) 
     VALUES ($id, $name, $muscleGroup, $muscleHead, $isCompound, $equipment)`
  );
  
  let exercisesToSeed: any[] = [];
  
  try {
    let hasNextPage = true;
    let url = 'https://oss.exercisedb.dev/api/v1/exercises?limit=25';
    let pageCount = 0;
    const MAX_PAGES = 100; // 1500/25 = 60, safe limit

    while (hasNextPage && pageCount < MAX_PAGES) {
      pageCount++;
      const response = await fetch(url);
      if (!response.ok) {
        console.warn(`Failed to fetch from ExerciseDB API (page ${pageCount}), status: ${response.status}`);
        break;
      }

      const result = await response.json();
      if (result.success && result.data) {
        const batch = result.data.map((ex: any) => ({
          id: ex.exerciseId,
          name: ex.name,
          muscle_group_primary: ex.bodyParts && ex.bodyParts.length > 0 ? ex.bodyParts[0] : 'Unknown',
          muscle_head_primary: ex.targetMuscles && ex.targetMuscles.length > 0 ? ex.targetMuscles[0] : 'Unknown',
          // Heuristic for compound exercises: multiple secondary muscles usually implies compound
          is_compound: ex.secondaryMuscles && ex.secondaryMuscles.length > 0 ? true : false,
          equipment: ex.equipments || []
        }));
        exercisesToSeed = exercisesToSeed.concat(batch);

        hasNextPage = result.meta?.hasNextPage;
        if (hasNextPage && result.meta?.nextCursor) {
          url = \`https://oss.exercisedb.dev/api/v1/exercises?limit=25&cursor=\${result.meta.nextCursor}\`;
        } else {
          hasNextPage = false;
        }
      } else {
        break;
      }
    }
    console.log(\`Fetched \${exercisesToSeed.length} exercises from ExerciseDB API.\`);
  } catch (error) {
    console.warn('Failed to fetch from ExerciseDB API, using fallback library:', error);
  }
  
  // Fallback to local hardcoded library if API fails
  if (exercisesToSeed.length === 0) {
    exercisesToSeed = EXERCISE_LIBRARY;
  }
  
  try {
    for (const exercise of exercisesToSeed) {
      await statement.executeAsync({
        $id: exercise.id,
        $name: exercise.name,
        $muscleGroup: exercise.muscle_group_primary,
        $muscleHead: exercise.muscle_head_primary,
        $isCompound: exercise.is_compound ? 1 : 0,
        $equipment: JSON.stringify(exercise.equipment),
      });
    }
    console.log('Successfully seeded exercises.');
  } finally {
    await statement.finalizeAsync();
  }
};


export const saveUserProfile = async (profile: any) => {
  const database = await getDB();
  const now = Date.now();
  
  await database.runAsync(
    `INSERT OR REPLACE INTO UserProfile (
      id, name, age, height, currentWeight, goalWeight, 
      fitnessGoal, experienceLevel, workoutFrequency, 
      equipmentAccess, updatedAt
    ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      profile.name,
      parseInt(profile.age),
      parseFloat(profile.height),
      parseFloat(profile.weight),
      parseFloat(profile.goalWeight),
      profile.fitnessGoal,
      profile.experienceLevel,
      parseInt(profile.workoutFrequency),
      profile.equipmentAccess,
      now
    ]
  );
  
  return now;
};
