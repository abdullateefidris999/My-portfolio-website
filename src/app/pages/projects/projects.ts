import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ProjectCardComponent } from '../../shared/project-card/project-card';
import { RouterModule } from '@angular/router';
import { Project } from '../../core/models/project.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent, RouterModule],
  templateUrl: './projects.html'
})
export class Projects implements OnInit {
  projects: Project[] = [];
  loading = true;
  error = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchProjects().subscribe({
      next: (data) => {
        this.projects = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = true;
      }
    });
  }

  fetchProjects(): Observable<Project[]> {
    return this.http.get<Project[]>('/data/projects.json');
  }
}
