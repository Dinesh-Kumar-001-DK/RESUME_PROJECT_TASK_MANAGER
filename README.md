# Taskify — Task Management Full-Stack Project

Taskify is a beginner-friendly task management dashboard built with **Spring Boot, MySQL, React, and Bootstrap**. Users can create tasks, assign priorities and due dates, update their status, filter the board by status, and see live dashboard counts.

## Features

- Create, read, update, and delete tasks
- Task priorities: `LOW`, `MEDIUM`, `HIGH`
- Task statuses: `PENDING`, `IN_PROGRESS`, `COMPLETED`
- Status filtering backed by the REST API
- Dashboard summary cards with live counts
- Due dates with overdue highlighting
- Frontend and backend validation
- Centralized API error handling
- Responsive React + Bootstrap interface
- 6 sample tasks inserted on first run

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 3.5.6, Spring MVC, Spring Data JPA |
| Database | MySQL 8 |
| Frontend | React 18, Vite 6, Bootstrap 5, Axios |
| Validation | Bean Validation (`spring-boot-starter-validation`) |
| Build | Maven Wrapper, npm |

## Project Structure

```text
backend/
  src/main/java/com/example/taskmanager/
    controller/   REST endpoints
    service/      CRUD rules and status parsing
    repository/   Spring Data JPA interfaces
    entity/       task entity and enums
    dto/          summary and message responses
    exception/    centralized error handling
  src/main/resources/application.properties
frontend/
  src/components/ TaskDashboard, TaskForm, and TaskItem
  src/api.js      Axios configuration
  src/helpers.js  date formatting and error helpers
```

The backend follows a simple layered flow:

```text
Controller -> Service -> Repository -> Entity -> MySQL
```

## Run Locally

### 1. Start MySQL

Make sure MySQL is running on `localhost:3306`. The JDBC URL creates the `task_management_db` database automatically.

Default configuration:

```properties
username = root
password = (empty)
```

If your MySQL root user has a password, set environment variables in the same terminal before starting the backend:

```powershell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "YOUR_MYSQL_PASSWORD"
```

To use a different MySQL host or port, set `DB_URL`:

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/task_management_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
```

### 2. Start the Backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Backend: `http://localhost:8081`

### 3. Start the Frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5174`

## API Overview

Base URL: `http://localhost:8081/api`

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/tasks` | List all tasks, newest first |
| `GET` | `/tasks?status=PENDING` | Filter tasks by status |
| `GET` | `/tasks/summary` | Get total, pending, in-progress, and completed counts |
| `GET` | `/tasks/{id}` | Get one task |
| `POST` | `/tasks` | Create a task |
| `PUT` | `/tasks/{id}` | Update a task |
| `DELETE` | `/tasks/{id}` | Delete a task |

### Create/Update Request

```json
{
  "title": "Finish DBMS assignment",
  "description": "Complete normalization and indexing questions.",
  "priority": "HIGH",
  "status": "PENDING",
  "dueDate": "2026-12-20"
}
```

`title` is required and limited to 120 characters. `description` is optional and limited to 1000 characters. Priority and status are required and must use the allowed enum values.

## Dashboard Counts

`GET /api/tasks/summary` returns:

```json
{
  "totalTasks": 6,
  "pendingTasks": 3,
  "inProgressTasks": 1,
  "completedTasks": 2
}
```

## Notes

- This is a learning project with a single shared task board.
- There is no login or per-user task ownership.
- Hibernate creates/updates the table automatically through `spring.jpa.hibernate.ddl-auto=update`.
- This is not a production task platform; reminders, sharing, attachments, and automated test coverage are not included.
