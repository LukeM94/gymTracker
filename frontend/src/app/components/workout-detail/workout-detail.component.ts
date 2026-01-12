import { Component, Input, Output, EventEmitter, OnChanges, OnDestroy } from '@angular/core';
import { WorkoutService } from '../../services/workout.service';
import { Workout, Exercise, WorkoutSession, ExerciseLog, Set } from '../../models/workout.model';

type ExercisePoint = { date: string; weight: number };
type ExerciseStats = {
  points: ExercisePoint[];
  latest: number | null;
  trend: number | null;
  maxWeight: number;
};

@Component({
  selector: 'app-workout-detail',
  templateUrl: './workout-detail.component.html',
  styleUrls: ['./workout-detail.component.css']
})
export class WorkoutDetailComponent implements OnChanges, OnDestroy {
  @Input() workout!: Workout;
  @Output() workoutUpdated = new EventEmitter<Workout>();

  newExerciseName = '';
  newExerciseNotes = '';
  showNewExerciseForm = false;
  
  showLogSessionForm = false;
  currentSession: WorkoutSession | null = null;
  selectedDate: string = '';
  
  // Rest timer
  restSeconds = 0;
  restInterval: any = null;
  isResting = false;
  defaultRestTime = 90; // 90 seconds default
  
  constructor(private workoutService: WorkoutService) {}

  ngOnChanges() {
    this.selectedDate = this.formatDate(new Date());
    this.sortSessions();
  }

  ngOnDestroy() {
    this.stopRestTimer();
  }

  sortSessions() {
    if (this.workout.sessions) {
      this.workout.sessions.sort((a, b) => {
        return new Date(this.parseDate(b.date)).getTime() - new Date(this.parseDate(a.date)).getTime();
      });
    }
  }

  formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
  }

  parseDate(dateStr: string): Date {
    const [day, month, year] = dateStr.split('/');
    // Assume all 2-digit years are in the 2000s for a gym tracker
    const fullYear = 2000 + parseInt(year);
    return new Date(fullYear, parseInt(month) - 1, parseInt(day));
  }

  addExercise() {
    if (this.newExerciseName.trim()) {
      const newExercise: Exercise = {
        name: this.newExerciseName,
        notes: this.newExerciseNotes
      };

      this.workout.exercises.push(newExercise);
      
      this.workoutService.updateWorkout(this.workout._id!, this.workout).subscribe(
        updated => {
          this.workout = updated;
          this.workoutUpdated.emit(updated);
          this.newExerciseName = '';
          this.newExerciseNotes = '';
          this.showNewExerciseForm = false;
        },
        error => console.error('Error adding exercise:', error)
      );
    }
  }

  deleteExercise(index: number, exercise: Exercise) {
    if (confirm(`Delete ${exercise.name}?`)) {
      this.workout.exercises.splice(index, 1);
      
      this.workoutService.updateWorkout(this.workout._id!, this.workout).subscribe(
        updated => {
          this.workout = updated;
          this.workoutUpdated.emit(updated);
        },
        error => console.error('Error deleting exercise:', error)
      );
    }
  }

  startNewSession() {
    this.currentSession = {
      date: this.selectedDate,
      exercises: this.workout.exercises.map(ex => ({
        exerciseName: ex.name,
        sets: []
      }))
    };
    this.showLogSessionForm = true;
  }

  addSet(exerciseLog: ExerciseLog) {
    exerciseLog.sets.push({ reps: null as any, weight: null as any });
  }

  removeSet(exerciseLog: ExerciseLog, index: number) {
    exerciseLog.sets.splice(index, 1);
  }

  startRestTimer(seconds?: number) {
    this.stopRestTimer();
    this.restSeconds = seconds || this.defaultRestTime;
    this.isResting = true;
    
    this.restInterval = setInterval(() => {
      this.restSeconds--;
      if (this.restSeconds <= 0) {
        this.stopRestTimer();
        // Play sound notification (optional)
        this.playNotificationSound();
      }
    }, 1000);
  }

  stopRestTimer() {
    if (this.restInterval) {
      clearInterval(this.restInterval);
      this.restInterval = null;
    }
    this.isResting = false;
    this.restSeconds = 0;
  }

  playNotificationSound() {
    // Simple beep using Web Audio API
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
      console.log('Audio not available');
    }
  }

  formatRestTime(): string {
    const mins = Math.floor(this.restSeconds / 60);
    const secs = this.restSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  saveSession() {
    if (this.currentSession) {
      // Filter out incomplete sets (missing reps or weight)
      this.currentSession.exercises = this.currentSession.exercises.map(ex => ({
        ...ex,
        sets: ex.sets.filter(set => set.reps != null && set.reps > 0 && set.weight != null && set.weight >= 0)
      }));
      
      // Filter out exercises with no valid sets
      this.currentSession.exercises = this.currentSession.exercises.filter(ex => ex.sets.length > 0);
      
      if (this.currentSession.exercises.length === 0) {
        alert('Please add at least one complete set (reps and weight) before saving.');
        return;
      }
      
      this.workoutService.addSession(this.workout._id!, this.currentSession).subscribe(
        updated => {
          this.workout = updated;
          this.workoutUpdated.emit(updated);
          this.sortSessions();
          this.currentSession = null;
          this.showLogSessionForm = false;
          this.stopRestTimer();
        },
        error => console.error('Error saving session:', error)
      );
    }
  }

  cancelSession() {
    this.currentSession = null;
    this.showLogSessionForm = false;
    this.stopRestTimer();
  }

  deleteSession(session: WorkoutSession) {
    if (confirm(`Delete session from ${session.date}?`)) {
      this.workoutService.removeSession(this.workout._id!, session.date).subscribe(
        () => {
          this.workout.sessions = this.workout.sessions.filter(s => s.date !== session.date);
          this.workoutUpdated.emit(this.workout);
        },
        error => console.error('Error deleting session:', error)
      );
    }
  }

  getExerciseStats(exerciseName: string): ExerciseStats {
    const points = (this.workout.sessions || [])
      .map(session => {
        const log = session.exercises?.find(ex => ex.exerciseName === exerciseName);
        if (!log || !log.sets || log.sets.length === 0) {
          return null;
        }

        const maxWeight = Math.max(...log.sets.map(set => set.weight ?? 0));
        if (isNaN(maxWeight) || maxWeight <= 0) {
          return null;
        }

        return { date: session.date, weight: maxWeight } as ExercisePoint;
      })
      .filter((point): point is ExercisePoint => Boolean(point))
      .sort((a, b) => this.parseDate(a.date).getTime() - this.parseDate(b.date).getTime());

    const latest = points.length ? points[points.length - 1].weight : null;
    const prev = points.length > 1 ? points[points.length - 2].weight : null;
    const trend = prev !== null && latest !== null ? latest - prev : null;
    const maxWeight = points.length ? Math.max(...points.map(p => p.weight)) : 0;

    return { points, latest, trend, maxWeight };
  }

  getSparklinePointsFromStats(stats: ExerciseStats): string {
    if (!stats.points.length || stats.maxWeight <= 0) {
      return '';
    }

    const height = 40;
    const padding = 4;
    const usableHeight = height - padding * 2;
    const step = stats.points.length === 1 ? 0 : 100 / (stats.points.length - 1);

    return stats.points
      .map((point, index) => {
        const x = stats.points.length === 1 ? 50 : index * step;
        const y = height - padding - (point.weight / stats.maxWeight) * usableHeight;
        return `${x},${y}`;
      })
      .join(' ');
  }

  getLastPointY(stats: ExerciseStats): number {
    if (!stats.points.length || stats.maxWeight <= 0) {
      return 36;
    }

    const height = 40;
    const padding = 4;
    const usableHeight = height - padding * 2;
    const lastWeight = stats.points[stats.points.length - 1].weight;
    return height - padding - (lastWeight / stats.maxWeight) * usableHeight;
  }

  trackByIndex(index: number): number {
    return index;
  }
}
