package com.example.taskmanager.config;

import com.example.taskmanager.entity.Task;
import com.example.taskmanager.entity.TaskPriority;
import com.example.taskmanager.entity.TaskStatus;
import com.example.taskmanager.repository.TaskRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataSeeder implements CommandLineRunner {

    private final TaskRepository taskRepository;

    public DataSeeder(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // Adds sample tasks once, only when the tasks table is empty.
    @Override
    public void run(String... args) {
        if (taskRepository.count() > 0) {
            return;
        }

        taskRepository.save(createSampleTask("Finish DBMS assignment",
                "Complete normalization and indexing questions.", TaskPriority.HIGH,
                TaskStatus.PENDING, LocalDate.now().plusDays(2)));
        taskRepository.save(createSampleTask("Revise Spring Boot notes",
                "Read controller, service, and repository annotations again.",
                TaskPriority.MEDIUM, TaskStatus.IN_PROGRESS, LocalDate.now().plusDays(1)));
        taskRepository.save(createSampleTask("Update resume",
                "Add the two new resume projects and proofread the summary.",
                TaskPriority.HIGH, TaskStatus.PENDING, LocalDate.now().plusDays(5)));
        taskRepository.save(createSampleTask("Submit project report",
                "Upload the final PDF to the college portal and email the guide.",
                TaskPriority.HIGH, TaskStatus.COMPLETED, LocalDate.now().minusDays(1)));
        taskRepository.save(createSampleTask("Practice two coding problems",
                "Solve one array problem and one string problem.",
                TaskPriority.MEDIUM, TaskStatus.COMPLETED, LocalDate.now()));
        taskRepository.save(createSampleTask("Plan weekend grocery list",
                "Check the kitchen and make a simple shopping list.",
                TaskPriority.LOW, TaskStatus.PENDING, LocalDate.now().plusDays(3)));
    }

    // Builds one task object from simple sample values.
    private Task createSampleTask(String title, String description, TaskPriority priority,
                                  TaskStatus status, LocalDate dueDate) {
        Task task = new Task();
        task.setTitle(title);
        task.setDescription(description);
        task.setPriority(priority);
        task.setStatus(status);
        task.setDueDate(dueDate);
        return task;
    }
}
