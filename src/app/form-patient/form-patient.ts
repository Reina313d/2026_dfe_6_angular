import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-form-patient',
  standalone: true, // ✅ IMPORTANT
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-patient.html',
  styleUrl: './form-patient.css',
})
export class FormPatient {

  formPatient = new FormGroup({
    prenom: new FormControl(''),
    nom: new FormControl(''),
    email: new FormControl(''),
  });

  private http = inject(HttpClient);
  private router = inject(Router);

  inputFormPatient() {
    console.log("tester");
    console.log(this.formPatient.value);

    let data = this.formPatient.value;

    this.http.post('http://localhost:3000/patients', data).subscribe({
      next: (res) => {
        console.log('Succès:', res);
        this.formPatient.reset();
        this.router.navigate(['/patient']);
      },
      error: (err) => {
        console.error('Erreur:', err);
      }
    });
  }
}