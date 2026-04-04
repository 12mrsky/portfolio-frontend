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

    if (isPlatformBrowser(this.platformId)) {
      AOS.init({
        duration: 1000,
        once: true
      });
    }

    this.loadProjects();
  }

  // ✅ FIXED VERSION
  loadProjects(retryCount: number = 0): void {
    this.loading = true;

    this.service.getProjects().subscribe({
      next: (data: Project[]) => {
        console.log('DATA RECEIVED:', data);

        // 🔥 HANDLE EMPTY RESPONSE WITH LIMIT
        if (!data || data.length === 0) {

          if (retryCount < 3) {
            console.warn(`⚠️ Empty response, retrying... (${retryCount + 1})`);

            setTimeout(() => {
              this.loadProjects(retryCount + 1);
            }, 2000);

            return;
          }

          // ❌ After retries, stop loading
          this.loading = false;
          this.error = 'No projects found.';
          return;
        }

        // ✅ SUCCESS
        this.projects = data;
        this.loading = false;

        // ✅ Refresh AOS after data loads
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