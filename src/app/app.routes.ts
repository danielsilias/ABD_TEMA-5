import { Routes } from '@angular/router';
import { StudentListComponent } from './components/student-list/student-list.component';

export const routes: Routes = [
  // Ruta por defecto: nos redirige automáticamente a la lista de estudiantes
  { path: '', redirectTo: 'students', pathMatch: 'full' },
  
  // Ruta que carga tu componente de alumnos
  { path: 'students', component: StudentListComponent }
];