import { Component, OnInit } from '@angular/core';
import { WorkoutService } from '../../services/workout.service';
import { Workout } from '../../models/workout.model';

@Component({
  selector: 'app-workout-list',
  templateUrl: './workout-list.component.html',
  styleUrls: ['./workout-list.component.css']
})
export class WorkoutListComponent implements OnInit {
  workouts: Workout[] = [];
  selectedWorkout: Workout | null = null;
  newWorkoutName = '';
  showNewWorkoutForm = false;

  constructor(private workoutService: WorkoutService) {}

  ngOnInit() {
    this.loadWorkouts();
  }

  loadWorkouts() {
    this.workoutService.getWorkouts().subscribe(
      workouts => this.workouts = workouts,
      error => console.error('Error loading workouts:', error)
    );
  }

  selectWorkout(workout: Workout) {
    this.selectedWorkout = workout;
  }

  createWorkout() {
    if (this.newWorkoutName.trim()) {
      const newWorkout: Workout = {
        name: this.newWorkoutName,
        exercises: [],
        sessions: []
      };
      
      this.workoutService.createWorkout(newWorkout).subscribe(
        workout => {
          this.workouts.push(workout);
          this.newWorkoutName = '';
          this.showNewWorkoutForm = false;
          this.selectedWorkout = workout;
        },
        error => console.error('Error creating workout:', error)
      );
    }
  }

  deleteWorkout(workout: Workout, event: Event) {
    event.stopPropagation();
    if (confirm(`Delete ${workout.name}?`)) {
      this.workoutService.deleteWorkout(workout._id!).subscribe(
        () => {
          this.workouts = this.workouts.filter(w => w._id !== workout._id);
          if (this.selectedWorkout?._id === workout._id) {
            this.selectedWorkout = null;
          }
        },
        error => console.error('Error deleting workout:', error)
      );
    }
  }

  onWorkoutUpdated(workout: Workout) {
    const index = this.workouts.findIndex(w => w._id === workout._id);
    if (index !== -1) {
      this.workouts[index] = workout;
    }
  }
}
