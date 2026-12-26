
package com.training.student.main;

import org.springframework.context.annotation.AnnotationConfigApplicationContext;

import com.training.student.config.AppConfig;
import com.training.student.model.Student;
import com.training.student.service.StudentService;

public class Main {

    public static void main(String[] args) {

        AnnotationConfigApplicationContext context =
                new AnnotationConfigApplicationContext(AppConfig.class);

        StudentService service = context.getBean(StudentService.class);

        try {
            System.out.println("===== REGISTER STUDENTS =====");
            service.registerStudent(new Student(101, "Rahul", "rahul@gmail.com", "Java", 22));
            service.registerStudent(new Student(102, "Priya", "priya@gmail.com", "Python", 21));
            service.registerStudent(new Student(103, "Kiran", "kiran@gmail.com", "Spring", 23));

            System.out.println("\n===== ALL STUDENTS =====");
            for (Student student : service.getAllStudents()) {
                System.out.println(student);
            }

            System.out.println("\n===== SEARCH STUDENT =====");
            System.out.println(service.getStudentById(102));

            System.out.println("\n===== UPDATE STUDENT =====");
            Student updatedStudent =
                    new Student(102, "Priya", "priya@gmail.com", "Java Full Stack", 21);
            service.updateStudent(updatedStudent);
            System.out.println(service.getStudentById(102));

            System.out.println("\n===== DELETE STUDENT =====");
            service.deleteStudent(103);

            System.out.println("\n===== STUDENTS AFTER DELETION =====");
            for (Student student : service.getAllStudents()) {
                System.out.println(student);
            }

            System.out.println("\n===== INVALID INPUT TEST =====");
            try {
                service.registerStudent(
                        new Student(104, "", "test@gmail.com", "Java", 22));
            } catch (IllegalArgumentException e) {
                System.out.println("Validation Error: " + e.getMessage());
            }

            System.out.println("\n===== MISSING STUDENT TEST =====");
            try {
                service.getStudentById(999);
            } catch (IllegalArgumentException e) {
                System.out.println("Search Error: " + e.getMessage());
            }

        } finally {
            context.close();
        }
    }
}
