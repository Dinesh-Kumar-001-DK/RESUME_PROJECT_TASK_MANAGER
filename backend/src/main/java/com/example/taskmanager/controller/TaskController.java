package com.example.taskmanager.controller;

import com.example.taskmanager.dto.MessageResponse;
import com.example.taskmanager.dto.TaskSummary;
import com.example.taskmanager.entity.Task;
import com.example.taskmanager.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // Returns tasks, optionally filtered by status.
    @GetMapping
    public List<Task> getTasks(@RequestParam(required = false) String status) {
        return taskService.getTasks(status);
    }

    // Returns the counts shown on the dashboard summary cards.
    @GetMapping("/summary")
    public TaskSummary getTaskSummary() {
        return taskService.getTaskSummary();
    }

    // Returns one task by id.
    @GetMapping("/{taskId}")
    public Task getTaskById(@PathVariable Long taskId) {
        return taskService.getTaskById(taskId);
    }

    // Creates a new task after validating the form fields.
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Task createTask(@Valid @RequestBody Task request) {
        return taskService.createTask(request);
    }

    // Updates the task with the given id.
    @PutMapping("/{taskId}")
    public Task updateTask(@PathVariable Long taskId, @Valid @RequestBody Task request) {
        return taskService.updateTask(taskId, request);
    }

    // Deletes the task with the given id.
    @DeleteMapping("/{taskId}")
    public MessageResponse deleteTask(@PathVariable Long taskId) {
        taskService.deleteTask(taskId);
        return new MessageResponse("Task deleted successfully");
    }
}
