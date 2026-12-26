
import { Component, OnInit } from '@angular/core';

import { Student } from './models/student';
import { StudentService } from './services/student.service';

import { DashboardComponent } from './components/dashboard/dashboard';
import { StudentFormComponent } from './components/student-form/student-form';
import { StudentListComponent } from './components/student-list/student-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    DashboardComponent,
    StudentFormComponent,
    StudentListComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  students: Student[] = [];

  editingStudent: Student | null = null;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getAllStudents();
  }

  onStudentSaved(): void {
    this.editingStudent = null;
    this.loadStudents();
  }

  onEditStudent(student: Student): void {
    this.editingStudent = { ...student };
  }

  onDeleteStudent(id: number): void {
    this.studentService.deleteStudent(id);
    this.loadStudents();

    if (this.editingStudent?.id === id) {
      this.editingStudent = null;
    }
  }
}
