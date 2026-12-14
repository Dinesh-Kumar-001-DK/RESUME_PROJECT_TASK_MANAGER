package com.example.taskmanager.exception;

public class BadRequestException extends RuntimeException {

    // Creates a simple error with a readable message.
    public BadRequestException(String message) {
        super(message);
    }
}
