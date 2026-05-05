import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import { ApplicationService, AppStats } from '../../core/services/application.service';
import { ApplicationStatus, STATUS_COLORS } from '../../shared/models/job-application';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatProgressSpinnerModule, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private svc = inject(ApplicationService);

  loading = signal(true);
  stats = signal<AppStats | null>(null);
  chartData = signal<ChartData<'doughnut'>>({ datasets: [], labels: [] });

  readonly chartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    plugins: { legend: { position: 'right' } }
  };

  private count = computed(() => (...keys: string[]) =>
    keys.reduce((sum, k) => sum + (this.stats()?.byStatus[k] ?? 0), 0)
  );

  activeCount = computed(() => this.count()('Applied', 'PhoneScreen', 'InterviewScheduled', 'TechnicalInterview'));
  interviewCount = computed(() => this.count()('InterviewScheduled', 'TechnicalInterview'));
  offerCount = computed(() => this.count()('OfferReceived'));

  ngOnInit() {
    this.svc.getStats().subscribe({
      next: stats => {
        const entries = Object.entries(stats.byStatus).filter(([, v]) => v > 0);
        this.chartData.set({
          labels: entries.map(([k]) => k.replace(/([A-Z])/g, ' $1').trim()),
          datasets: [{
            data: entries.map(([, v]) => v),
            backgroundColor: entries.map(([k]) =>
              STATUS_COLORS[ApplicationStatus[k as keyof typeof ApplicationStatus]]
            )
          }]
        });
        this.stats.set(stats);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}
