export interface ExerciseDef {
  id: string;
  name: string;
  muscle_group_primary: string;
  muscle_head_primary: string;
  is_compound: boolean;
  equipment: string[];
}

export const EXERCISE_LIBRARY: ExerciseDef[] = [
  // CHEST
  {
    id: 'e-chest-01',
    name: 'Barbell Bench Press',
    muscle_group_primary: 'Chest',
    muscle_head_primary: 'Mid/Lower (sternal)',
    is_compound: true,
    equipment: ['Barbell', 'Full Gym'],
  },
  {
    id: 'e-chest-02',
    name: 'Incline Dumbbell Press',
    muscle_group_primary: 'Chest',
    muscle_head_primary: 'Upper (clavicular)',
    is_compound: true,
    equipment: ['Dumbbells', 'Full Gym'],
  },
  {
    id: 'e-chest-03',
    name: 'Cable Crossover',
    muscle_group_primary: 'Chest',
    muscle_head_primary: 'Mid/Lower (sternal)',
    is_compound: false,
    equipment: ['Full Gym'],
  },
  {
    id: 'e-chest-04',
    name: 'Push-up',
    muscle_group_primary: 'Chest',
    muscle_head_primary: 'Mid/Lower (sternal)',
    is_compound: true,
    equipment: ['Bodyweight', 'Full Gym', 'Dumbbells', 'Barbell'],
  },

  // BACK
  {
    id: 'e-back-01',
    name: 'Deadlift',
    muscle_group_primary: 'Back',
    muscle_head_primary: 'Lower Back/Erectors',
    is_compound: true,
    equipment: ['Barbell', 'Full Gym'],
  },
  {
    id: 'e-back-02',
    name: 'Pull-Up',
    muscle_group_primary: 'Back',
    muscle_head_primary: 'Lats',
    is_compound: true,
    equipment: ['Bodyweight', 'Full Gym'],
  },
  {
    id: 'e-back-03',
    name: 'Lat Pulldown',
    muscle_group_primary: 'Back',
    muscle_head_primary: 'Lats',
    is_compound: true,
    equipment: ['Full Gym'],
  },
  {
    id: 'e-back-04',
    name: 'Barbell Row',
    muscle_group_primary: 'Back',
    muscle_head_primary: 'Mid-back / Rhomboids',
    is_compound: true,
    equipment: ['Barbell', 'Full Gym'],
  },
  {
    id: 'e-back-05',
    name: 'Dumbbell Row',
    muscle_group_primary: 'Back',
    muscle_head_primary: 'Lats',
    is_compound: true,
    equipment: ['Dumbbells', 'Full Gym'],
  },

  // SHOULDERS
  {
    id: 'e-shoulders-01',
    name: 'Overhead Press',
    muscle_group_primary: 'Shoulders',
    muscle_head_primary: 'Front delt',
    is_compound: true,
    equipment: ['Barbell', 'Full Gym'],
  },
  {
    id: 'e-shoulders-02',
    name: 'Dumbbell Shoulder Press',
    muscle_group_primary: 'Shoulders',
    muscle_head_primary: 'Front delt',
    is_compound: true,
    equipment: ['Dumbbells', 'Full Gym'],
  },
  {
    id: 'e-shoulders-03',
    name: 'Lateral Raise',
    muscle_group_primary: 'Shoulders',
    muscle_head_primary: 'Side delt',
    is_compound: false,
    equipment: ['Dumbbells', 'Full Gym'],
  },
  {
    id: 'e-shoulders-04',
    name: 'Face Pull',
    muscle_group_primary: 'Shoulders',
    muscle_head_primary: 'Rear delt',
    is_compound: false,
    equipment: ['Full Gym'],
  },

  // LEGS - QUADS
  {
    id: 'e-legs-01',
    name: 'Barbell Squat',
    muscle_group_primary: 'Quadriceps',
    muscle_head_primary: 'Quadriceps',
    is_compound: true,
    equipment: ['Barbell', 'Full Gym'],
  },
  {
    id: 'e-legs-02',
    name: 'Leg Press',
    muscle_group_primary: 'Quadriceps',
    muscle_head_primary: 'Quadriceps',
    is_compound: true,
    equipment: ['Full Gym'],
  },
  {
    id: 'e-legs-03',
    name: 'Bulgarian Split Squat',
    muscle_group_primary: 'Quadriceps',
    muscle_head_primary: 'Quadriceps',
    is_compound: true,
    equipment: ['Dumbbells', 'Full Gym'],
  },
  {
    id: 'e-legs-04',
    name: 'Leg Extension',
    muscle_group_primary: 'Quadriceps',
    muscle_head_primary: 'Quadriceps',
    is_compound: false,
    equipment: ['Full Gym'],
  },

  // LEGS - HAMSTRINGS
  {
    id: 'e-hams-01',
    name: 'Romanian Deadlift',
    muscle_group_primary: 'Hamstrings',
    muscle_head_primary: 'Hamstrings',
    is_compound: true,
    equipment: ['Barbell', 'Dumbbells', 'Full Gym'],
  },
  {
    id: 'e-hams-02',
    name: 'Lying Leg Curl',
    muscle_group_primary: 'Hamstrings',
    muscle_head_primary: 'Hamstrings',
    is_compound: false,
    equipment: ['Full Gym'],
  },

  // BICEPS
  {
    id: 'e-biceps-01',
    name: 'Barbell Curl',
    muscle_group_primary: 'Biceps',
    muscle_head_primary: 'Long head',
    is_compound: false,
    equipment: ['Barbell', 'Full Gym'],
  },
  {
    id: 'e-biceps-02',
    name: 'Dumbbell Curl',
    muscle_group_primary: 'Biceps',
    muscle_head_primary: 'Short head',
    is_compound: false,
    equipment: ['Dumbbells', 'Full Gym'],
  },
  {
    id: 'e-biceps-03',
    name: 'Hammer Curl',
    muscle_group_primary: 'Biceps',
    muscle_head_primary: 'Long head',
    is_compound: false,
    equipment: ['Dumbbells', 'Full Gym'],
  },

  // TRICEPS
  {
    id: 'e-triceps-01',
    name: 'Tricep Pushdown',
    muscle_group_primary: 'Triceps',
    muscle_head_primary: 'Lateral head',
    is_compound: false,
    equipment: ['Full Gym'],
  },
  {
    id: 'e-triceps-02',
    name: 'Overhead Tricep Extension',
    muscle_group_primary: 'Triceps',
    muscle_head_primary: 'Long head',
    is_compound: false,
    equipment: ['Dumbbells', 'Full Gym'],
  },
  {
    id: 'e-triceps-03',
    name: 'Close-Grip Bench Press',
    muscle_group_primary: 'Triceps',
    muscle_head_primary: 'Medial head',
    is_compound: true,
    equipment: ['Barbell', 'Full Gym'],
  },

  // CORE
  {
    id: 'e-core-01',
    name: 'Plank',
    muscle_group_primary: 'Core',
    muscle_head_primary: 'Core',
    is_compound: false,
    equipment: ['Bodyweight', 'Full Gym', 'Dumbbells', 'Barbell'],
  },
  {
    id: 'e-core-02',
    name: 'Cable Crunch',
    muscle_group_primary: 'Core',
    muscle_head_primary: 'Core',
    is_compound: false,
    equipment: ['Full Gym'],
  },
  {
    id: 'e-core-03',
    name: 'Hanging Leg Raise',
    muscle_group_primary: 'Core',
    muscle_head_primary: 'Core',
    is_compound: true,
    equipment: ['Bodyweight', 'Full Gym'],
  }
];
