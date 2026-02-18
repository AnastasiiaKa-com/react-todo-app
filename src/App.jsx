import { useState, useEffect } from "react";
import styles from "./App.module.css";

function App() {

  const MIN_LENGTH = 1;
  const MAX_LENGTH = 80;

  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch {
      return [];
    }
  });

  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {

    const trimmed = input.trim();

    if (trimmed.length < MIN_LENGTH) return;

    if (trimmed.length > MAX_LENGTH) {
      alert(`Maximum ${MAX_LENGTH} characters allowed`);
      return;
    }

    const newTask = {
      id: Date.now(),
      text: trimmed,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className={styles.container}>

      <h1 className={styles.title}>My Todo App ✨</h1>

      <div className={styles.inputContainer}>

        <input
          className={styles.input}
          type="text"
          placeholder={`Enter task (max ${MAX_LENGTH} chars)`}
          value={input}
          maxLength={MAX_LENGTH}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />

        <button
          className={styles.addButton}
          onClick={addTask}
        >
          Add
        </button>

      </div>

      {tasks.length === 0 && (
        <p className={styles.empty}>
          No tasks yet
        </p>
      )}

      <ul className={styles.list}>

        {tasks.map(task => (

          <li key={task.id} className={styles.listItem}>

            <div className={styles.taskContainer}>

              <input
                type="checkbox"
                className={styles.checkbox}
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />

              <span
                className={
                  task.completed
                    ? styles.completed
                    : styles.text
                }
              >
                {task.text}
              </span>

            </div>

            <button
              className={styles.deleteButton}
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>

          </li>

        ))}

      </ul>

      <div className={styles.footer}>
        Created by Anastasiia ✨
      </div>

    </div>
  );
}

export default App;