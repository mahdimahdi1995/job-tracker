import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { JobApplication } from '../../shared/models/job-application';

export interface AppStats {
  total: number;
  byStatus: Record<string, number>;
}

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/api/applications`;

  getAll(status?: number) {
    const params: Record<string, string> = {};
    if (status !== undefined) params['status'] = status.toString();
    return this.http.get<JobApplication[]>(this.url, { params });
  }

  getStats() {
    return this.http.get<AppStats>(`${this.url}/stats`);
  }

  create(app: Omit<JobApplication, 'id' | 'updatedAt'>) {
    return this.http.post<JobApplication>(this.url, app);
  }

  update(app: JobApplication) {
    return this.http.put<void>(`${this.url}/${app.id}`, app);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
