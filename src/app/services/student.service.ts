import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  // Ruta de tu microservicio de Spring Boot corriendo en Docker o Local
  private apiUrl = 'http://localhost:8090/api/student/all'; // 👈 Asegúrate de que termine en /student/all

  constructor(private http: HttpClient) { }

  // Método para obtener todos los estudiantes
  getStudents(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}