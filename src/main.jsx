/* eslint-disable react-refresh/only-export-components */
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./main.css";
<main className="css"></main>;
let header = (
  <nav className="navbar navbar-expand-lg bg-body-tertiary ">
    <div className="container-fluid">
      <a className="navbar-brand" href="#">
        CheckMe
      </a>
    </div>
    <label className="switch me-3 mt-2 ">
      <input
        type="checkbox"
        onClick={() => {
          document.body.classList.toggle("dark-mode");
        }}
      />
      <span className="slider round"></span>
    </label>
  </nav>
);
function Content() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }
  function addTask() {
    if (newTask.trim() === "") {
      alert("Please enter a task.");
      return;
    }
    setTasks((t) => [...t, { text: newTask, done: false }]);

    setNewTask("");
    document.querySelector("input[type='text']").value = "";
  }
  function taskDone(index) {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, done: true } : task
    );
    setTasks(updatedTasks);
  }
  function moveUp(index) {
    setTasks((prevTasks) => {
      if (index > 0) {
        const newTasks = [...prevTasks];
        [newTasks[index], newTasks[index - 1]] = [
          newTasks[index - 1],
          newTasks[index],
        ];
        return newTasks;
      }
      return prevTasks;
    });
  }
  function moveDown(index) {
    setTasks((prevTasks) => {
      if (index < prevTasks.length - 1) {
        const newTasks = [...prevTasks];
        [newTasks[index], newTasks[index + 1]] = [
          newTasks[index + 1],
          newTasks[index],
        ];
        return newTasks;
      }
      return prevTasks;
    });
  }
  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-body">
              <h5 className="card-title text-center mb-4">To DO LIST</h5>
              <form>
                <div className="mb-3 d-flex">
                  <input
                    type="text"
                    className="form-control me-2"
                    placeholder="Enter a new task"
                    onChange={handleInputChange}
                  />
                  <button
                    type="submit"
                    className="btn btn-primary"
                    onClick={() => addTask()}
                  >
                    Add Task
                  </button>
                </div>
                <ol className="list-group">
                  {tasks.map((task, index) => (
                    <li
                      className="list-group-item d-flex align-items-center"
                      key={index}
                    >
                      <p
                        className="text mb-0"
                        style={{
                          textDecoration: task.done ? "line-through" : "none",
                        }}
                      >
                        {task.text}
                      </p>
                      <div className="deploy-buttons d-flex gap-2 ms-auto">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => taskDone(index)}
                        >
                          ✅
                        </button>
                        <button
                          className="move-up btn btn-secondary btn-sm"
                          onClick={() => moveUp(index)}
                        >
                          👆
                        </button>
                        <button
                          className="move-down btn btn-secondary btn-sm"
                          onClick={() => moveDown(index)}
                        >
                          👇
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteTask(index)}
                        >
                          🗑️
                        </button>
                      </div>
                    </li>
                  ))}
                </ol>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
let footer = (
  <div
    className="bg-dark text-white d-flex align-items-center justify-content-center px-3 py-2 goo"
    style={{
      position: "fixed",
      left: 0,
      bottom: 0,
      width: "100%",
      zIndex: 1000,
    }}
  >
    <p className="mb-3 text-center flex-grow-1">
      &copy; {new Date().getFullYear()} CheckMe. All rights reserved.
    </p>
    <div className="d-flex gap-2">
      <a
        href="https://www.instagram.com/devoxi.dev"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa-brands fa-instagram btn btn-outline-danger"></i>
      </a>
      <a
        href="https://www.facebook.com/profile.php?id=61579274807990"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa-brands fa-facebook btn btn-outline-primary"></i>
      </a>
    </div>
  </div>
);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {header}
    <Content />
    {footer}
  </StrictMode>
);
