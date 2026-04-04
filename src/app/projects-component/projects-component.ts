import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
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
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {

    // ✅ Run AOS only in browser
    if (isPlatformBrowser(this.platformId)) {
      AOS.init({
        duration: 1000,
        once: true
      });
    }

    this.loadProjects();
  }

  // ✅ FINAL FIXED METHOD
  loadProjects(): void {
    this.loading = true;

    this.service.getProjects().subscribe({
      next: (data: Project[]) => {
        console.log('DATA RECEIVED:', data);

        // 🔥 FORCE CHANGE DETECTION
        this.projects = [...data];

        this.loading = false;
        this.error = '';

        // ✅ Refresh animations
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
      }
    });
  }
}