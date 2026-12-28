
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentFormComponent implements OnChanges {

  @Input() studentToEdit: Student | null = null;

  @Output() studentSaved = new EventEmitter<void>();

  fullName = '';
  email = '';
  course = '';
  age: number | null = null;

  constructor(private studentService: StudentService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['studentToEdit']) {
      if (this.studentToEdit) {
        this.fullName = this.studentToEdit.fullName;
        this.email = this.studentToEdit.email;
        this.course = this.studentToEdit.course;
        this.age = this.studentToEdit.age;
      } else {
        this.clearForm();
      }
    }
  }

  saveStudent(form: NgForm): void {

    if (form.invalid || this.age === null) {
      return;
    }

    const student: Student = {
      id: this.studentToEdit?.id ?? null as any,
      fullName: this.fullName.trim(),
      email: this.email.trim(),
      course: this.course.trim(),
      age: this.age
    };

    if (this.studentToEdit) {

      this.studentService.updateStudent(student).subscribe({
        next: () => {
          alert('Student updated successfully!');
          this.finishSave(form);
        },
        error: (error) => {
          console.error('Update failed:', error);
          alert('Failed to update student.');
        }
      });

    } else {

      this.studentService.addStudent(student).subscribe({
        next: () => {
          alert('Student added successfully!');
          this.finishSave(form);
        },
        error: (error) => {
          console.error('Add failed:', error);
          alert('Failed to add student.');
        }
      });
    }
  }

  finishSave(form: NgForm): void {
    this.clearForm();
    form.resetForm();
    this.studentSaved.emit();
  }

  clearForm(): void {
    this.fullName = '';
    this.email = '';
    this.course = '';
    this.age = null;
  }
}
