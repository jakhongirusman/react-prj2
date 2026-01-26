import React, { useState } from "react";

const ProfileComp = () => {
  const [toDo, setToDo] = useState([]);
  const [task, setTask] = useState("");

  const addTodo = (e) => {
    e.preventDefault();
    const value = task.trim();
    if (!value) return;

    const newTask = {
      id: Date.now(),
      text: task,
      done: false,
    };
    setToDo((prev) => [...prev, newTask]);
    setTask("");
  };
  const resetTodo = () => {
    setToDo([]);
  };

  const delTodo = (id) => {
    setToDo((prev) => prev.filter((data) => data.id !== id));
  };
  const toggleDone = (id) => {
    setToDo((prev) =>
      prev.map((data) =>
        data.id === id ? { ...data, done: !data.done } : data,
      ),
    );
  };

  return (
    <div>
      <div className="wrapper">
        <h1>To-Do List</h1>
        <div className="input-container">
          <form onSubmit={addTodo}>
            <input
              type="text"
              placeholder="Add a new task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button onClick={addTodo}>Add</button>
            <button onClick={resetTodo}>Reset</button>
          </form>
        </div>
        <span>Total: {toDo.length}</span>
        <span>Done: {toDo.filter((task) => task.done).length}</span>
        <ul>
          {toDo.map((value, index) => (
            <div>
              <li key={value.id}>{value.text}</li>
              <input type="checkbox" onChange={() => toggleDone(value.id)} />
              <span
                style={{ textDecoration: value.done ? "line-through" : "none" }}
              >
                {index + 1}.{value.text}{" "}
              </span>
              <button onClick={() => delTodo(value.id)}>Delete</button>
            </div>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProfileComp;
