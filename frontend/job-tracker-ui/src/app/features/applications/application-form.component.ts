import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { JobApplication, ApplicationStatus, STATUS_LABELS } from '../../shared/models/job-application';

function toNoonUtc(d: Date): string {
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12)).toISOString();
}

@Component({
  selector: 'app-application-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, MatDialogModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatDatepickerModule, MatButtonModule
  ],
  templateUrl: './application-form.component.html',
  styleUrl: './application-form.component.scss'
})
export class ApplicationFormComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ApplicationFormComponent>);
  readonly data: JobApplication | null = inject(MAT_DIALOG_DATA);

  readonly statusOptions = Object.entries(STATUS_LABELS).map(([value, label]) => ({
    value: Number(value) as ApplicationStatus,
    label
  }));

  form = this.fb.group({
    companyName: [this.data?.companyName ?? '', Validators.required],
    jobTitle: [this.data?.jobTitle ?? '', Validators.required],
    applicationDate: [this.data ? new Date(this.data.applicationDate) : new Date(), Validators.required],
    status: [this.data?.status ?? ApplicationStatus.Applied, Validators.required],
    notes: [this.data?.notes ?? ''],
    jobUrl: [this.data?.jobUrl ?? '']
  });

  get title() { return this.data ? 'Edit Application' : 'Add Application'; }

  save() {
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    this.dialogRef.close({
      ...this.data,
      companyName: v.companyName,
      jobTitle: v.jobTitle,
      applicationDate: toNoonUtc(v.applicationDate as Date),
      status: v.status,
      notes: v.notes || null,
      jobUrl: v.jobUrl || null
    });
  }

  cancel() { this.dialogRef.close(); }
}
