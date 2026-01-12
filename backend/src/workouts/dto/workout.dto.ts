export class CreateExerciseDto {
  name: string;
  notes?: string;
}

export class CreateWorkoutDto {
  name: string;
  exercises?: CreateExerciseDto[];
}

export class UpdateWorkoutDto {
  name?: string;
  exercises?: CreateExerciseDto[];
}

export class SetDto {
  reps: number;
  weight: number;
}

export class ExerciseLogDto {
  exerciseName: string;
  sets: SetDto[];
}

export class WorkoutSessionDto {
  date: string;
  exercises: ExerciseLogDto[];
}

export class AddSessionDto {
  date: string;
  exercises: ExerciseLogDto[];
}
