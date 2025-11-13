

import { useState, useEffect } from "react";
import "./Home.css";

function Home() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage once
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  // Save tasks to localStorage every time they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;
    const newTask = { text: task, date };

    // Update local state
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);

    // Also add to ongoing list
    const ongoing = JSON.parse(localStorage.getItem("ongoing")) || [];
    localStorage.setItem("ongoing", JSON.stringify([...ongoing, newTask]));

    // Reset input fields
    setTask("");
    setDate("");
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  const addToHistory = (item) => {
    const history = JSON.parse(localStorage.getItem("history")) || [];
    localStorage.setItem("history", JSON.stringify([...history, item]));
    deleteTask(tasks.indexOf(item));
  };

  return (
    <div>
      <div style={{ textAlign: "center" }}>
        <input type="text" value={task} placeholder="Enter your task" className="task-input" onChange={(e) => setTask(e.target.value)}/>
        <input type="date" value={date} className="date-input" onChange={(e) => setDate(e.target.value)}/>
        <button className="add-button" onClick={addTask}>Add</button>
      </div>

      <hr style={{ marginTop: "50px" }} />

      <ul>
        {tasks.map((item, index) => (
          <li key={index} className="task-item">
            {item.text} <span>{item.date}</span>
            <div className="task-buttons">
              <button onClick={() => deleteTask(index)}>Delete</button>
              <button onClick={() => addToHistory(item)}>Done</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
