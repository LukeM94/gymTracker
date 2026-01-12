export interface Exercise {
  name: string;
  notes?: string;
}

export interface Set {
  reps: number;
  weight: number;
}

export interface ExerciseLog {
  exerciseName: string;
  sets: Set[];
}

export interface WorkoutSession {
  date: string;
  exercises: ExerciseLog[];
}

export interface Workout {
  _id?: string;
  name: string;
  exercises: Exercise[];
  sessions: WorkoutSession[];
  createdAt?: Date;
  updatedAt?: Date;
}
