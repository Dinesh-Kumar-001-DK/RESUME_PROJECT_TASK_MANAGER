import { formatDueDate } from "../helpers";

// Returns the badge class for a priority.
function getPriorityClass(priority) {
  if (priority === "HIGH") return "priority-high";
  if (priority === "MEDIUM") return "priority-medium";
  return "priority-low";
}

// Returns the badge class for a status.
function getStatusClass(status) {
  if (status === "COMPLETED") return "status-completed";
  if (status === "IN_PROGRESS") return "status-progress";
  return "status-pending";
}

// Makes enum values easier to read on the screen.
function getStatusLabel(status) {
  if (status === "IN_PROGRESS") return "In progress";
  if (status === "COMPLETED") return "Completed";
  return "Pending";
}

// Checks whether an unfinished task is past its due date.
function isOverdue(task) {
  if (!task.dueDate || task.status === "COMPLETED") {
    return false;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(task.dueDate + "T00:00:00");
  return dueDate < today;
}

// Shows one task with its badges, due date, and action buttons.
function TaskItem({ task, onEdit, onDelete }) {
  return (
    <article className="task-item">
      <div className="task-item-main">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={getStatusClass(task.status)}>{getStatusLabel(task.status)}</span>
        </div>

        {task.description && <p className="task-description">{task.description}</p>}

        <div className="task-meta">
          <span className={"priority-badge " + getPriorityClass(task.priority)}>
            {task.priority.charAt(0) + task.priority.slice(1).toLowerCase()} priority
          </span>
          <span className={isOverdue(task) ? "due-date overdue" : "due-date"}>
            {isOverdue(task) ? "⚠ Overdue · " : "📅 "}
            {formatDueDate(task.dueDate)}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
