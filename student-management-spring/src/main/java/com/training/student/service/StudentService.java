
package com.training.student.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.training.student.model.Student;
import com.training.student.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    // Constructor Injection
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Register student
    public void registerStudent(Student student) {

        if (student.getFullName() == null ||
            student.getFullName().trim().isEmpty()) {
            throw new IllegalArgumentException("Student name cannot be empty");
        }

        if (student.getAge() < 5 || student.getAge() > 100) {
            throw new IllegalArgumentException("Invalid student age");
        }

        if (student.getCourse() == null ||
            student.getCourse().trim().isEmpty()) {
            throw new IllegalArgumentException("Course cannot be empty");
        }

        if (studentRepository.findById(student.getId()) != null) {
            throw new IllegalArgumentException("Student ID already exists");
        }

        studentRepository.save(student);
        System.out.println("Student registered successfully!");
    }

    // List all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Search student
    public Student getStudentById(int id) {
        Student student = studentRepository.findById(id);

        if (student == null) {
            throw new IllegalArgumentException("Student not found!");
        }

        return student;
    }

    // Update student
    public void updateStudent(Student student) {

        if (student.getFullName() == null ||
            student.getFullName().trim().isEmpty()) {
            throw new IllegalArgumentException("Student name cannot be empty");
        }

        if (student.getAge() < 5 || student.getAge() > 100) {
            throw new IllegalArgumentException("Invalid student age");
        }

        if (student.getCourse() == null ||
            student.getCourse().trim().isEmpty()) {
            throw new IllegalArgumentException("Course cannot be empty");
        }

        if (!studentRepository.update(student)) {
            throw new IllegalArgumentException("Student not found!");
        }

        System.out.println("Student updated successfully!");
    }

    // Delete student
    public void deleteStudent(int id) {
        if (!studentRepository.deleteById(id)) {
            throw new IllegalArgumentException("Student not found!");
        }

        System.out.println("Student deleted successfully!");
    }
}
