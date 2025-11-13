
import React, { useEffect, useState } from "react";
import "./Ongoing.css";

function Ongoing() {
  const [ongoing, setOngoing] = useState([]);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("ongoing")) || [];
    setOngoing(saved);
  }, []);
    
  const deleteTask = (index) => {
    const newOngoing = ongoing.filter((_, i) => i !== index);
    setOngoing(newOngoing);
    localStorage.setItem("ongoing", JSON.stringify(newOngoing));
  };
  
  const addToHistory = (item) => {
    const history = JSON.parse(localStorage.getItem("history")) || [];
    localStorage.setItem("history", JSON.stringify([...history, item]));
    deleteTask(ongoing.indexOf(item));
  };
  return (
    <div>
      <h2>Ongoing Tasks</h2>
      <ul>
        {ongoing.map((item, index) => (
          <li key={index} className="ongoing-item">
            {item.text} ({item.date})
            <button onClick={() => deleteTask(index)} className="delete-button">Delete</button>
            <button onClick={() => addToHistory(item)} className="done-button">Done</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Ongoing;
