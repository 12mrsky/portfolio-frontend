import { Component, OnInit, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ProjectService, Project } from '../services/project.service';
import { CommonModule } from '@angular/common';
import * as AOS from 'aos';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects-component.html',
  styleUrls: ['./projects-component.css']
})
export class ProjectsComponent implements OnInit {

  projects: Project[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(
    private service: ProjectService,
    private cdr: ChangeDetectorRef, // 🔥 IMPORTANT
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {
      AOS.init({
        duration: 1000,
        once: true
      });
    }

    this.loadProjects();
  }

  loadProjects(): void {
    this.loading = true;

    this.service.getProjects().subscribe({
      next: (data: Project[]) => {
        console.log('DATA RECEIVED:', data);

        this.projects = data;
        this.loading = false;
        this.error = '';

        // 🔥 FORCE UI UPDATE
        this.cdr.detectChanges();

        if (isPlatformBrowser(this.platformId)) {
          setTimeout(() => {
            AOS.refresh();
          }, 100);
        }
      },

      error: (err) => {
        console.error('API Error:', err);

        this.error = 'Unable to load projects.';
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }
}