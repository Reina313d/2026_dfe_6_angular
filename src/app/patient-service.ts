import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private http = inject(HttpClient);
  host = 'http://localhost:3000';

  getPatients() {
    return this.http.get(this.host + '/patients');
  }

  storePatient(data: any) {
    return this.http.post(this.host + '/patients', data);
  }

  findPatient(id: any) {
    return this.http.get(this.host + '/patients/' + id);
  }

  getPatientById(id: any) {
    return this.findPatient(id);
  }

  updatePatient(id: any, data: any) {
    return this.http.put(this.host + '/patients/' + id, data);
  }
}