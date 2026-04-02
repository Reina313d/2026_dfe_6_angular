import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient.html',
  styleUrl: './patient.css',
})
export class Patient implements OnInit {

  title = 'Patients';

  tableauPatients2: any[] = [];

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    this.getPatients().subscribe({
      next: (res: any[]) => {
        this.tableauPatients2 = res;
      },
      error: (err) => {
        console.error('Erreur API:', err);
      }
    });
  }

  getPatients() {
    return this.http.get<any[]>("http://localhost:3000/patients");
  }

  getInfoPatient() {
    this.router.navigate(['direction']);
  }
}