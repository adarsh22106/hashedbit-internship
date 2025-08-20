import React, { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [todoList, setTodoList] = useState([]);

  const handleAddTask = () => {
    if (task.trim() === '') return;

    const newList = [...todoList, task.trim()];
    const sortedList = newList.sort((a, b) => a.localeCompare(b));
    setTodoList(sortedList);
    setTask('');
  };

  const handleDeleteTask = (index) => {
    const updatedList = [...todoList];
    updatedList.splice(index, 1);
    setTodoList(updatedList.sort((a, b) => a.localeCompare(b)));
  };

  return (
    <div className="container">
      <h2>TODO LIST</h2>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAddTask}>Add</button>
      </div>

      <ul className="todo-list">
        {todoList.map((item, index) => (
          <li key={index}>
            {item}
            <button className="delete-btn" onClick={() => handleDeleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
