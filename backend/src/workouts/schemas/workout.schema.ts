import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Exercise, ExerciseSchema } from './exercise.schema';

export type WorkoutDocument = Workout & Document;

@Schema()
export class Set {
  @Prop({ required: true })
  reps: number;

  @Prop({ required: true })
  weight: number;
}

export const SetSchema = SchemaFactory.createForClass(Set);

@Schema()
export class ExerciseLog {
  @Prop({ required: true })
  exerciseName: string;

  @Prop({ type: [SetSchema], default: [] })
  sets: Set[];
}

export const ExerciseLogSchema = SchemaFactory.createForClass(ExerciseLog);

@Schema()
export class WorkoutSession {
  @Prop({ required: true })
  date: string;

  @Prop({ type: [ExerciseLogSchema], default: [] })
  exercises: ExerciseLog[];
}

export const WorkoutSessionSchema = SchemaFactory.createForClass(WorkoutSession);

@Schema({ timestamps: true })
export class Workout {
  @Prop({ required: true })
  name: string; // e.g., "Leg Day", "Arm Day"

  @Prop({ type: [ExerciseSchema], default: [] })
  exercises: Exercise[];

  @Prop({ type: [WorkoutSessionSchema], default: [] })
  sessions: WorkoutSession[];
}

export const WorkoutSchema = SchemaFactory.createForClass(Workout);
