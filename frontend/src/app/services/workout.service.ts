import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Workout, WorkoutSession } from '../models/workout.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  private apiUrl = `${environment.apiUrl}/workouts`;

  constructor(private http: HttpClient) {}

  getWorkouts(): Observable<Workout[]> {
    return this.http.get<Workout[]>(this.apiUrl);
  }

  getWorkout(id: string): Observable<Workout> {
    return this.http.get<Workout>(`${this.apiUrl}/${id}`);
  }

  createWorkout(workout: Workout): Observable<Workout> {
    return this.http.post<Workout>(this.apiUrl, workout);
  }

  updateWorkout(id: string, workout: Workout): Observable<Workout> {
    return this.http.put<Workout>(`${this.apiUrl}/${id}`, workout);
  }

  deleteWorkout(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  addSession(workoutId: string, session: WorkoutSession): Observable<Workout> {
    return this.http.post<Workout>(
      `${this.apiUrl}/${workoutId}/sessions`,
      session
    );
  }

  removeSession(workoutId: string, date: string): Observable<void> {
    // Encode the date because it contains slashes (dd/mm/yy) which break the URL path
    const encodedDate = encodeURIComponent(date);
    return this.http.delete<void>(
      `${this.apiUrl}/${workoutId}/sessions/${encodedDate}`
    );
  }
}
