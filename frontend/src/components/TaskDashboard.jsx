import { useEffect, useState } from "react";
import api from "../api";
import { getErrorMessage } from "../helpers";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

// Shows summary cards, the task form, filters, and the task list.
function TaskDashboard() {
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0
  });
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Loads filtered tasks and summary counts when the filter changes.
  useEffect(() => {
    loadTasks(selectedStatus);
    loadSummary();
  }, [selectedStatus]);

  // Gets tasks from the API. ALL means no status filter.
  async function loadTasks(status) {
    setLoading(true);
    setError("");
    try {
      let url = "/tasks";
      if (status !== "ALL") {
        url = "/tasks?status=" + status;
      }
      const response = await api.get(url);
      setTasks(response.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not load tasks."));
    } finally {
      setLoading(false);
    }
  }

  // Gets the four counts used by the dashboard summary cards.
  async function loadSummary() {
    try {
      const response = await api.get("/tasks/summary");
      setSummary(response.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not load task counts."));
    }
  }

  // Creates or updates a task, then refreshes the page data.
  async function handleSave(taskData, taskId) {
    setError("");
    setSuccess("");
    try {
      if (taskId) {
        await api.put("/tasks/" + taskId, taskData);
        setSuccess("Task updated successfully.");
      } else {
        await api.post("/tasks", taskData);
        setSuccess("Task added successfully.");
      }
      setEditingTask(null);
      await loadTasks(selectedStatus);
      await loadSummary();
      return true;
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not save the task."));
      return false;
    }
  }

  // Deletes a task after the user confirms.
  async function handleDelete(taskId) {
    const confirmed = window.confirm("Delete this task? This cannot be undone.");
    if (!confirmed) {
      return;
    }

    setError("");
    setSuccess("");
    try {
      await api.delete("/tasks/" + taskId);
      if (editingTask && editingTask.id === taskId) {
        setEditingTask(null);
      }
      setSuccess("Task deleted.");
      await loadTasks(selectedStatus);
      await loadSummary();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not delete the task."));
    }
  }

  // Puts a task into the form for editing.
  function handleEdit(task) {
    setEditingTask(task);
    setSuccess("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Leaves edit mode without changing anything.
  function handleCancelEdit() {
    setEditingTask(null);
  }

  // Filters the list by one of the three task statuses.
  function handleFilterClick(status) {
    setSelectedStatus(status);
    setSuccess("");
  }

  // Returns the heading text for the current filter.
  function getListTitle() {
    if (selectedStatus === "ALL") return "All tasks";
    if (selectedStatus === "PENDING") return "Pending";
    if (selectedStatus === "IN_PROGRESS") return "In progress";
    return "Completed";
  }

  return (
    <>
      <section className="dashboard-hero">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <span className="eyebrow">YOUR WORKSPACE</span>
              <h1>Small steps.<br />Finished work.</h1>
              <p>
                Write tasks down, choose a priority, and move them forward.
                This dashboard uses real REST APIs and a MySQL database.
              </p>
            </div>
            <div className="col-lg-4">
              <div className="focus-note">
                <span className="focus-note-label">FOCUS RULE</span>
                <strong>Pick one task.<br />Finish it.<br />Then pick the next.</strong>
                <span className="focus-note-line"></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="container dashboard-content">
        <div className="row g-3 summary-row">
          <div className="col-6 col-lg-3">
            <button
              className={selectedStatus === "ALL" ? "stat-card active h-100" : "stat-card h-100"}
              onClick={() => handleFilterClick("ALL")}
            >
              <span className="stat-icon">🗂️</span>
              <span className="stat-label">All tasks</span>
              <strong>{summary.totalTasks}</strong>
            </button>
          </div>
          <div className="col-6 col-lg-3">
            <button
              className={selectedStatus === "PENDING" ? "stat-card active h-100" : "stat-card h-100"}
              onClick={() => handleFilterClick("PENDING")}
            >
              <span className="stat-icon">⏳</span>
              <span className="stat-label">Pending</span>
              <strong>{summary.pendingTasks}</strong>
            </button>
          </div>
          <div className="col-6 col-lg-3">
            <button
              className={selectedStatus === "IN_PROGRESS" ? "stat-card active h-100" : "stat-card h-100"}
              onClick={() => handleFilterClick("IN_PROGRESS")}
            >
              <span className="stat-icon">🚀</span>
              <span className="stat-label">In progress</span>
              <strong>{summary.inProgressTasks}</strong>
            </button>
          </div>
          <div className="col-6 col-lg-3">
            <button
              className={selectedStatus === "COMPLETED" ? "stat-card active h-100" : "stat-card h-100"}
              onClick={() => handleFilterClick("COMPLETED")}
            >
              <span className="stat-icon">✅</span>
              <span className="stat-label">Completed</span>
              <strong>{summary.completedTasks}</strong>
            </button>
          </div>
        </div>

        {error && <div className="alert alert-danger mt-4">{error}</div>}
        {success && <div className="alert alert-success mt-4">{success}</div>}

        <div className="row g-4 mt-1">
          <div className="col-lg-4">
            <TaskForm
              editingTask={editingTask}
              onSave={handleSave}
              onCancel={handleCancelEdit}
            />
          </div>

          <div className="col-lg-8">
            <section className="task-list-panel">
              <div className="list-header">
                <div>
                  <span className="eyebrow">TASK BOARD</span>
                  <h2>{getListTitle()}</h2>
                </div>
                <span className="task-count">{tasks.length} shown</span>
              </div>

              <div className="filter-tabs">
                <button
                  className={selectedStatus === "ALL" ? "filter-button active" : "filter-button"}
                  onClick={() => handleFilterClick("ALL")}
                >
                  All
                </button>
                <button
                  className={selectedStatus === "PENDING" ? "filter-button active" : "filter-button"}
                  onClick={() => handleFilterClick("PENDING")}
                >
                  Pending
                </button>
                <button
                  className={selectedStatus === "IN_PROGRESS" ? "filter-button active" : "filter-button"}
                  onClick={() => handleFilterClick("IN_PROGRESS")}
                >
                  In progress
                </button>
                <button
                  className={selectedStatus === "COMPLETED" ? "filter-button active" : "filter-button"}
                  onClick={() => handleFilterClick("COMPLETED")}
                >
                  Completed
                </button>
              </div>

              {loading ? (
                <div className="list-loading">
                  <div className="spinner-border text-primary" role="status"></div>
                  <p>Loading tasks...</p>
                </div>
              ) : tasks.length === 0 ? (
                <div className="empty-state">
                  <span>🌱</span>
                  <h3>No tasks in this view</h3>
                  <p>
                    {selectedStatus === "ALL"
                      ? "Add your first task using the form."
                      : "Try another filter or add a task with this status."}
                  </p>
                </div>
              ) : (
                <div className="task-list">
                  {tasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

export default TaskDashboard;
