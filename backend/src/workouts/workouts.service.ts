import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Workout, WorkoutDocument } from './schemas/workout.schema';
import { CreateWorkoutDto, UpdateWorkoutDto, AddSessionDto } from './dto/workout.dto';

@Injectable()
export class WorkoutsService {
  constructor(
    @InjectModel(Workout.name) private workoutModel: Model<WorkoutDocument>,
  ) {}

  async create(createWorkoutDto: CreateWorkoutDto): Promise<Workout> {
    const createdWorkout = new this.workoutModel(createWorkoutDto);
    return createdWorkout.save();
  }

  async findAll(): Promise<Workout[]> {
    return this.workoutModel.find().exec();
  }

  async findOne(id: string): Promise<Workout> {
    const workout = await this.workoutModel.findById(id).exec();
    if (!workout) {
      throw new NotFoundException(`Workout with ID ${id} not found`);
    }
    return workout;
  }

  async update(id: string, updateWorkoutDto: UpdateWorkoutDto): Promise<Workout> {
    const updatedWorkout = await this.workoutModel
      .findByIdAndUpdate(id, updateWorkoutDto, { new: true })
      .exec();
    if (!updatedWorkout) {
      throw new NotFoundException(`Workout with ID ${id} not found`);
    }
    return updatedWorkout;
  }

  async remove(id: string): Promise<void> {
    const result = await this.workoutModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Workout with ID ${id} not found`);
    }
  }

  async addSession(
    workoutId: string,
    sessionDto: AddSessionDto,
  ): Promise<Workout> {
    const workout = await this.findOne(workoutId);
    
    // Remove existing session for this date if it exists
    const updatedWorkout = await this.workoutModel
      .findByIdAndUpdate(
        workoutId,
        { 
          $pull: { sessions: { date: sessionDto.date } },
        },
        { new: false }
      )
      .exec();
    
    // Add the new session
    const finalWorkout = await this.workoutModel
      .findByIdAndUpdate(
        workoutId,
        { 
          $push: { sessions: sessionDto },
        },
        { new: true }
      )
      .exec();
    
    if (!finalWorkout) {
      throw new NotFoundException(`Workout with ID ${workoutId} not found`);
    }
    
    return finalWorkout;
  }

  async removeSession(workoutId: string, date: string): Promise<void> {
    // Date arrives URL-encoded from the client because it contains slashes
    const decodedDate = decodeURIComponent(date);
    const result = await this.workoutModel
      .findByIdAndUpdate(
        workoutId,
        { $pull: { sessions: { date: decodedDate } } },
        { new: true }
      )
      .exec();
    
    if (!result) {
      throw new NotFoundException(`Workout with ID ${workoutId} not found`);
    }
  }
}
