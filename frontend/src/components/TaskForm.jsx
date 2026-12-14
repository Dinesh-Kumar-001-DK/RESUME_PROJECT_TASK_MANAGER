import { useEffect, useState } from "react";

// Shows the add/edit form with simple frontend validation.
function TaskForm({ editingTask, onSave, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [status, setStatus] = useState("PENDING");
  const [dueDate, setDueDate] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // Fills the form when edit is clicked, and clears it after saving.
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || "");
      setPriority(editingTask.priority);
      setStatus(editingTask.status);
      setDueDate(editingTask.dueDate || "");
      setFieldErrors({});
    } else {
      clearForm();
    }
  }, [editingTask]);

  // Puts every field back to its starting value.
  function clearForm() {
    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
    setStatus("PENDING");
    setDueDate("");
    setFieldErrors({});
  }

  // Checks the form fields and returns true when they are valid.
  function validateForm() {
    const errors = {};

    if (!title.trim()) {
      errors.title = "Please enter a task title.";
    } else if (title.trim().length > 120) {
      errors.title = "Title must be 120 characters or less.";
    }

    if (description.length > 1000) {
      errors.description = "Description must be 1000 characters or less.";
    }

    if (!priority) {
      errors.priority = "Please choose a priority.";
    }

    if (!status) {
      errors.status = "Please choose a status.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  // Validates the form and sends the task to the parent dashboard.
  async function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority: priority,
      status: status,
      dueDate: dueDate ? dueDate : null
    };

    setSaving(true);
    const saved = await onSave(taskData, editingTask ? editingTask.id : null);
    setSaving(false);

    if (saved) {
      clearForm();
    }
  }

  return (
    <section className="form-card">
      <span className="eyebrow">{editingTask ? "EDIT MODE" : "QUICK ADD"}</span>
      <h2>{editingTask ? "Edit task" : "Add a task"}</h2>
      <p className="form-subtitle">
        {editingTask
          ? "Change the details and save your updates."
          : "A clear task is easier to finish."}
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label" htmlFor="task-title">Title *</label>
          <input
            id="task-title"
            type="text"
            className={fieldErrors.title ? "form-control is-invalid" : "form-control"}
            placeholder="What needs to be done?"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength="120"
          />
          {fieldErrors.title && <div className="field-error">{fieldErrors.title}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="task-description">Description</label>
          <textarea
            id="task-description"
            className={fieldErrors.description ? "form-control is-invalid" : "form-control"}
            rows="3"
            placeholder="Add a short note or checklist..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength="1000"
          ></textarea>
          {fieldErrors.description && (
            <div className="field-error">{fieldErrors.description}</div>
          )}
        </div>

        <div className="row g-3">
          <div className="col-sm-6">
            <label className="form-label" htmlFor="task-priority">Priority *</label>
            <select
              id="task-priority"
              className={fieldErrors.priority ? "form-select is-invalid" : "form-select"}
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
            {fieldErrors.priority && <div className="field-error">{fieldErrors.priority}</div>}
          </div>

          <div className="col-sm-6">
            <label className="form-label" htmlFor="task-status">Status *</label>
            <select
              id="task-status"
              className={fieldErrors.status ? "form-select is-invalid" : "form-select"}
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
            {fieldErrors.status && <div className="field-error">{fieldErrors.status}</div>}
          </div>
        </div>

        <div className="mb-4 mt-3">
          <label className="form-label" htmlFor="task-due-date">Due date</label>
          <input
            id="task-due-date"
            type="date"
            className="form-control"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary flex-grow-1" disabled={saving}>
            {saving ? "Saving..." : editingTask ? "Update task" : "Add task"}
          </button>
          {editingTask && (
            <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
