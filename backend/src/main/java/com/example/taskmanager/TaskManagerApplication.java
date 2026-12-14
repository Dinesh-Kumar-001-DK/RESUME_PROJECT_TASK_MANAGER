package com.example.taskmanager;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class TaskManagerApplication {

    // Starts the task management backend.
    public static void main(String[] args) {
        SpringApplication.run(TaskManagerApplication.class, args);
    }
}
