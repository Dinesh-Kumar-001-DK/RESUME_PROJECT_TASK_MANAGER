package com.example.taskmanager.exception;

public class ResourceNotFoundException extends RuntimeException {

    // Creates a "not found" error with a readable message.
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
