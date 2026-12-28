
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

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

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  // Load all students from backend
  loadStudents(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
        this.cdr.detectChanges();

        console.log('Students loaded:', this.students);
      },
      error: (error) => {
        console.error('Error loading students:', error);
        alert('Unable to load students. Please check the backend.');
      }
    });
  }

  // After adding or updating a student
  onStudentSaved(): void {
    this.editingStudent = null;
    this.loadStudents();
  }

  // Edit student
  onEditStudent(student: Student): void {
    this.editingStudent = { ...student };
  }

  // Delete student
  onDeleteStudent(id: number): void {
    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.loadStudents();

        if (this.editingStudent?.id === id) {
          this.editingStudent = null;
        }

        alert('Student deleted successfully!');
      },
      error: (error) => {
        console.error('Delete failed:', error);
        alert('Unable to delete student.');
      }
    });
  }
}
