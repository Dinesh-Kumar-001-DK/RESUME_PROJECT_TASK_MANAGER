package com.example.taskmanager.service;

import com.example.taskmanager.dto.TaskSummary;
import com.example.taskmanager.entity.Task;
import com.example.taskmanager.entity.TaskStatus;
import com.example.taskmanager.exception.BadRequestException;
import com.example.taskmanager.exception.ResourceNotFoundException;
import com.example.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // Returns all tasks, or only tasks with the requested status.
    public List<Task> getTasks(String status) {
        if (status == null || status.trim().isEmpty()) {
            return taskRepository.findAllByOrderByCreatedAtDesc();
        }
        TaskStatus taskStatus = parseStatus(status);
        return taskRepository.findByStatusOrderByCreatedAtDesc(taskStatus);
    }

    // Returns one task or throws a clear not-found error.
    public Task getTaskById(Long taskId) {
        return taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));
    }

    // Creates a new task using only the fields the form is allowed to change.
    public Task createTask(Task request) {
        Task task = new Task();
        copyTaskFields(task, request);
        return taskRepository.save(task);
    }

    // Updates an existing task and keeps its id and creation time.
    public Task updateTask(Long taskId, Task request) {
        Task task = getTaskById(taskId);
        copyTaskFields(task, request);
        return taskRepository.save(task);
    }

    // Deletes a task after checking that it exists.
    public void deleteTask(Long taskId) {
        Task task = getTaskById(taskId);
        taskRepository.delete(task);
    }

    // Counts tasks for the dashboard summary cards.
    public TaskSummary getTaskSummary() {
        long total = taskRepository.count();
        long pending = taskRepository.countByStatus(TaskStatus.PENDING);
        long inProgress = taskRepository.countByStatus(TaskStatus.IN_PROGRESS);
        long completed = taskRepository.countByStatus(TaskStatus.COMPLETED);
        return new TaskSummary(total, pending, inProgress, completed);
    }

    // Turns a text status into an enum or throws a friendly error.
    private TaskStatus parseStatus(String status) {
        try {
            return TaskStatus.valueOf(status.trim().toUpperCase());
        } catch (IllegalArgumentException exception) {
            throw new BadRequestException("Status must be PENDING, IN_PROGRESS, or COMPLETED");
        }
    }

    // Copies editable form fields from the request onto the saved task.
    private void copyTaskFields(Task task, Task request) {
        task.setTitle(request.getTitle().trim());
        task.setDescription(trimDescription(request.getDescription()));
        task.setPriority(request.getPriority());
        task.setStatus(request.getStatus());
        task.setDueDate(request.getDueDate());
    }

    // Trims description text and stores an empty description as null.
    private String trimDescription(String description) {
        if (description == null || description.trim().isEmpty()) {
            return null;
        }
        return description.trim();
    }
}
