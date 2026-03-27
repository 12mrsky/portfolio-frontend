import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';

/* 🔥 STRONG MODEL (UPDATED) */
export interface Project {
  id: number;
  title: string;
  description: string;

  techStack?: string;
  imageUrl?: string;

  githubUrl?: string;
  liveUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  // 🔥 UPDATED LIVE API URL
  private apiUrl = 'https://portfolio-backend-5zgs.onrender.com/api/projects';

  constructor(private http: HttpClient) {}

  /* ✅ GET ALL PROJECTS */
  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl)
      .pipe(
        catchError(this.handleError)
      );
  }

  /* ✅ GET BY ID */
  getProjectById(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  /* ✅ ADD PROJECT */
  addProject(project: Project): Observable<Project> {
    return this.http.post<Project>(this.apiUrl, project)
      .pipe(
        catchError(this.handleError)
      );
  }

  /* ✅ UPDATE PROJECT */
  updateProject(id: number, project: Project): Observable<Project> {
    return this.http.put<Project>(`${this.apiUrl}/${id}`, project)
      .pipe(
        catchError(this.handleError)
      );
  }

  /* ✅ DELETE PROJECT */
  deleteProject(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  /* 🔥 CENTRAL ERROR HANDLING */
  private handleError(error: any) {
    console.error('API Error:', error);

    return throwError(() => new Error(
      error?.error?.message || 'Something went wrong!'
    ));
  }
}