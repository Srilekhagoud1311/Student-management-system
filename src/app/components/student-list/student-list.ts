
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent {

  @Input() students: Student[] = [];

  @Output() editStudent = new EventEmitter<Student>();

  @Output() deleteStudent = new EventEmitter<number>();

  searchText = '';

  get filteredStudents(): Student[] {
    const search = this.searchText.toLowerCase().trim();

    if (!search) {
      return this.students;
    }

    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }

  onEdit(student: Student): void {
    this.editStudent.emit(student);
  }

  onDelete(id: number): void {
    const confirmDelete = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.deleteStudent.emit(id);
    }
  }
}
