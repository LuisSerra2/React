import { TasksHeader } from "./components/TasksHeader";
import { TasksContainer } from "./components/TasksContainer";
import { AddTask } from "./components/AddTask";
import { useEffect, useState } from "react";
import type { Task } from "./utils/types";
import "./App.css";


function App() {
   const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(task: Omit<Task, "id">) {
    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: currentTasks.length + 1,
        ...task,
      },
    ]);
  }

  return (
    <>
      <title>Tasks Project</title>

      <div className="container">
        <TasksHeader />
        <TasksContainer tasks={tasks} />
        <AddTask onAddTask={addTask} />
      </div>
    </>
  );
}

export default App;
