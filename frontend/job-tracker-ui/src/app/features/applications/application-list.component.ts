import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApplicationService } from '../../core/services/application.service';
import { JobApplication, ApplicationStatus, STATUS_LABELS, STATUS_COLORS } from '../../shared/models/job-application';
import { ApplicationFormComponent } from './application-form.component';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [
    CommonModule, DatePipe, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatButtonModule, MatIconModule, MatChipsModule,
    MatSelectModule, MatFormFieldModule, MatProgressSpinnerModule
  ],
  templateUrl: './application-list.component.html',
  styleUrl: './application-list.component.scss'
})
export class ApplicationListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  private svc = inject(ApplicationService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  readonly columns = ['companyName', 'jobTitle', 'applicationDate', 'status', 'actions'];
  readonly dataSource = new MatTableDataSource<JobApplication>([]);
  readonly statusOptions = [
    { value: '' as const, label: 'All Statuses' },
    ...Object.entries(STATUS_LABELS).map(([value, label]) => ({
      value: Number(value) as ApplicationStatus, label
    }))
  ];
  readonly STATUS_LABELS = STATUS_LABELS;
  readonly STATUS_COLORS = STATUS_COLORS;

  loading = signal(true);
  selectedStatus: ApplicationStatus | '' = '';

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    const status = this.selectedStatus !== '' ? this.selectedStatus : undefined;
    this.svc.getAll(status).subscribe({
      next: (data: JobApplication[]) => {
        this.dataSource.data = data;
        this.loading.set(false);
        setTimeout(() => {
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        });
      },
      error: () => { this.loading.set(false); }
    });
  }

  openForm(app?: JobApplication) {
    this.dialog.open(ApplicationFormComponent, { width: '520px', data: app ?? null })
      .afterClosed().subscribe(result => {
        if (!result) return;
        if (app) {
          this.svc.update({ ...result, id: app.id }).subscribe(() => {
            this.snackBar.open('Updated', 'OK', { duration: 3000 });
            this.load();
          });
        } else {
          this.svc.create(result).subscribe(() => {
            this.snackBar.open('Application added', 'OK', { duration: 3000 });
            this.load();
          });
        }
      });
  }

  statusLabel(status: ApplicationStatus): string { return STATUS_LABELS[status]; }
  statusColor(status: ApplicationStatus): string { return STATUS_COLORS[status]; }

  delete(app: JobApplication) {
    if (!confirm(`Delete application at ${app.companyName}?`)) return;
    this.svc.delete(app.id).subscribe(() => {
      this.snackBar.open('Deleted', 'OK', { duration: 2000 });
      this.load();
    });
  }
}
