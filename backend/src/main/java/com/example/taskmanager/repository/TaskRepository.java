package com.example.taskmanager.repository;

import com.example.taskmanager.entity.Task;
import com.example.taskmanager.entity.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {

    // Returns all tasks with the newest task first.
    List<Task> findAllByOrderByCreatedAtDesc();

    // Returns tasks with one status, newest first.
    List<Task> findByStatusOrderByCreatedAtDesc(TaskStatus status);

    // Counts how many tasks have a certain status.
    long countByStatus(TaskStatus status);
}
