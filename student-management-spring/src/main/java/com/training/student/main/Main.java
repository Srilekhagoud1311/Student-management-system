package com.training.student.main;

import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import com.training.student.config.AppConfig;
import com.training.student.service.StudentService;

public class Main {

    public static void main(String[] args) {

        AnnotationConfigApplicationContext context =
                new AnnotationConfigApplicationContext(AppConfig.class);

        StudentService service = context.getBean(StudentService.class);

        System.out.println("Student Management System Started!");

        context.close();
    }
}
