import * as Crypto from 'expo-crypto';
import { EXERCISE_LIBRARY } from '../constants/exerciseLibrary';
import { getDB } from '../utils/db';

export interface UserProfile {
  id: string;
  workoutFrequency: number;
  fitnessGoal: string; // 'hypertrophy', 'strength', 'endurance'
  experienceLevel: string; // 'beginner', 'intermediate', 'advanced'
  equipmentAccess: string;
}

export const selectSplit = (frequency: number) => {
  if (frequency <= 2) return 'Full Body';
  if (frequency <= 4) return 'Upper/Lower';
  return 'Push/Pull/Legs';
};

export const selectProgressionTemplate = (goal: string) => {
  const g = goal.toLowerCase();
  if (g.includes('strength')) {
    return { sets: 4, minReps: 3, maxReps: 6, rpe: 8 };
  } else if (g.includes('endurance')) {
    return { sets: 3, minReps: 12, maxReps: 20, rpe: 7 };
  }
  // Default to hypertrophy
  return { sets: 3, minReps: 8, maxReps: 12, rpe: 8 };
};

export const generateRoutineSkeleton = (split: string, template: any) => {
  // Mock skeleton generator based on split
  const skeleton = [];
  if (split === 'Full Body') {
    skeleton.push({ day: 1, name: 'Full Body A', slots: ['Quadriceps', 'Hamstrings', 'Chest', 'Back', 'Shoulders'] });
    skeleton.push({ day: 2, name: 'Full Body B', slots: ['Quadriceps', 'Hamstrings', 'Chest', 'Back', 'Core'] });
  } else if (split === 'Upper/Lower') {
    skeleton.push({ day: 1, name: 'Upper A', slots: ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps'] });
    skeleton.push({ day: 2, name: 'Lower A', slots: ['Quadriceps', 'Hamstrings', 'Calves', 'Core'] });
    skeleton.push({ day: 3, name: 'Upper B', slots: ['Back', 'Chest', 'Shoulders', 'Triceps', 'Biceps'] });
    skeleton.push({ day: 4, name: 'Lower B', slots: ['Hamstrings', 'Quadriceps', 'Calves', 'Core'] });
  } else {
    // PPL
    skeleton.push({ day: 1, name: 'Push', slots: ['Chest', 'Shoulders', 'Triceps'] });
    skeleton.push({ day: 2, name: 'Pull', slots: ['Back', 'Biceps', 'Rear delt'] });
    skeleton.push({ day: 3, name: 'Legs', slots: ['Quadriceps', 'Hamstrings', 'Calves', 'Core'] });
  }
  return skeleton;
};

// Mocks the LLM matching process
export const mockLLMExerciseSelection = (skeleton: any[], equipment: string) => {
  const plan: any = { sessions: [] };
  
  skeleton.forEach((dayData, index) => {
    const session = {
      id: Crypto.randomUUID(),
      name: dayData.name,
      day_number: dayData.day,
      exercises: [] as any[]
    };
    
    dayData.slots.forEach((muscleGroup: string, slotIndex: number) => {
      // Find an exercise matching the muscle group
      const availableEx = EXERCISE_LIBRARY.filter(ex => 
        ex.muscle_group_primary.toLowerCase() === muscleGroup.toLowerCase() ||
        ex.muscle_head_primary.toLowerCase() === muscleGroup.toLowerCase()
      );
      
      const selected = availableEx.length > 0 ? availableEx[0] : EXERCISE_LIBRARY[0];
      
      session.exercises.push({
        id: Crypto.randomUUID(),
        exercise_id: selected.id,
        name: selected.name,
        slot_number: slotIndex + 1,
      });
    });
    
    plan.sessions.push(session);
  });
  
  return plan;
};

export const validateWeeklyVolume = (plan: any, template: any) => {
  // Pseudocode: count total sets per muscle group across the week
  // Return boolean indicating if valid, or adjust the plan
  return true; 
};

export const generateAndSavePlan = async (profile: UserProfile) => {
  const db = await getDB();
  
  const split = selectSplit(profile.workoutFrequency);
  const template = selectProgressionTemplate(profile.fitnessGoal);
  const skeleton = generateRoutineSkeleton(split, template);
  
  // MOCK LLM: In the future, this calls Supabase Edge Function
  const generatedPlan = mockLLMExerciseSelection(skeleton, profile.equipmentAccess);
  
  const isValid = validateWeeklyVolume(generatedPlan, template);
  if (!isValid) {
    console.warn("Generated plan failed volume validation.");
  }
  
  // Save to DB
  const planId = Crypto.randomUUID();
  const now = Date.now();
  
  await db.runAsync(
    `INSERT INTO WorkoutPlans (id, user_id, goal, split_type, block_length_weeks, created_at, active)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [planId, profile.id || 'local-user', profile.fitnessGoal, split, 8, now, 1]
  );
  
  for (const session of generatedPlan.sessions) {
    await db.runAsync(
      `INSERT INTO WorkoutSessions (id, plan_id, user_id, name, day_number, date, completed)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [session.id, planId, profile.id || 'local-user', session.name, session.day_number, null, 0]
    );
    
    for (const ex of session.exercises) {
      const logId = Crypto.randomUUID();
      await db.runAsync(
        `INSERT INTO ExerciseLogs (id, session_id, exercise_id, slot_number, notes)
         VALUES (?, ?, ?, ?, ?)`,
        [logId, session.id, ex.exercise_id, ex.slot_number, '']
      );
      
      // Create sets for this exercise log based on template
      for (let s = 1; s <= template.sets; s++) {
        await db.runAsync(
          `INSERT INTO SetLogs (id, exercise_log_id, set_number, target_reps, target_rpe, completed)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [Crypto.randomUUID(), logId, s, template.maxReps, template.rpe, 0]
        );
      }
    }
  }
  
  return planId;
};
