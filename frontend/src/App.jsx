import TaskDashboard from "./components/TaskDashboard";

// Lays out the top bar, dashboard, and footer.
function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="task-brand">
            <span className="task-brand-mark">T</span>
            <span>
              Taskify
              <small>small steps, every day</small>
            </span>
          </div>
          <span className="topbar-note">Spring Boot + MySQL + React</span>
        </div>
      </header>

      <TaskDashboard />

      <footer className="app-footer">
        <div className="container">
          Taskify is a student learning project. Data is saved in MySQL.
        </div>
      </footer>
    </div>
  );
}

export default App;
