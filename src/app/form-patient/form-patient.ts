import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../patient-service';
@Component({
  selector: 'app-form-patient',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-patient.html',
  styleUrl: './form-patient.css',
})
export class FormPatient implements OnInit {
  isedit = false

  idpatient: any = null
  private activateRoute = inject(ActivatedRoute)

  patient: any
  


   formPatient=new FormGroup({
    prenom : new FormControl(''),
    nom : new FormControl(''),
    mail : new FormControl(''),
    age : new FormControl('')  
  });

   private http = inject(HttpClient);
   private router = inject(Router);
   private patientService = inject(PatientService);

   ngOnInit(): void {
    const id = this.activateRoute.snapshot.paramMap.get('id');
    if (id) {
      this.isedit = true;
      this.idpatient = id;
      this.loadPatient(id);
    }
   }

   loadPatient(id: string): void {
    this.patientService.getPatientById(id).subscribe({
      next: (patient: any) => {
        this.patient = patient;
        this.formPatient.patchValue({
          prenom: patient.prenom,
          nom: patient.nom,
          mail: patient.mail,
          age: patient.age
        });
      },
      error: (err) => {
        console.error('Erreur lors du chargement du patient:', err);
      }
    });
   }

  inputFormPatient(){
    console.log("tester");
    console.log(this.formPatient.value);
    let data = this.formPatient.value;
    
    if (this.isedit && this.idpatient) {
      this.patientService.updatePatient(this.idpatient, data).subscribe({
        next: (res) => {
          console.log('Patient mise à jour avec succès:');
          console.log(res);
          this.formPatient.reset(); 
          this.router.navigate(['/patient']);
        },
        error: (err) => {
          console.error('Erreur lors de la mise à jour:');
          console.log(err);
        }
      });
    } else {
      
      this.patientService.storePatient(data).subscribe({
        next: (res) => {
          console.log('Données envoyées avec succès:');
          console.log(res);
          this.formPatient.reset(); 
          this.router.navigate(['/patient']);
        },
        error: (err) => {
          console.error('Erreur lors de l\'envoi des données:');
          console.log(err);
        }
      });
    }
  }

}