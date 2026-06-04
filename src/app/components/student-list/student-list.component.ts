import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit {
  // Inyectamos el servicio de forma segura
  private studentService = inject(StudentService);
  
  // Arreglo local para almacenar los alumnos traídos de Spring Boot
  students: any[] = [];
  // Agrega esta propiedad arriba
selectedCourse: any = null;

// Agrega este método al final de la clase, antes del último cierre '}'
viewCourse(student: any) {
  // Verificamos si student tiene la propiedad courseName
  if (student.courseName) {
    this.selectedCourse = {
      // Como tu backend no envía un ID de curso, dejamos N/A
      id: 'N/A', 
      name: student.courseName,
      // Si el backend no envía 'modality', ponemos un texto por defecto
      modality: 'Presencial / Virtual' 
    };
  } else {
    // Si no hay curso, mostramos el mensaje de curso no asignado
    this.selectedCourse = {
      id: 'N/A',
      name: 'Curso No Asignado o Pendiente de Inscripción',
      modality: 'N/A'
    };
  }
}

closeModal() {
  this.selectedCourse = null;
}

  ngOnInit(): void {
    this.obtenerEstudiantes();
  }

  obtenerEstudiantes(): void {
    this.studentService.getStudents().subscribe({
      next: (data) => {
        this.students = data;
        console.log('Estudiantes cargados desde el Microservicio:', data);
      },
      error: (err) => {
        console.error('Error al conectar con el backend de Spring Boot:', err);
      }
    });
  }
}