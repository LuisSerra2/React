import { useState } from "react";
import type { Task, TaskStatus } from "../utils/types";
import "./AddTask.css";

type AddTaskProps = {
  onAddTask: (task: Omit<Task, "id">) => void;
};

export function AddTask({ onAddTask }: AddTaskProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("None");

  function handleSubmit() {
    if (title.trim() === "") {
      return;
    }

    onAddTask({
      title,
      description,
      status,
    });

    setTitle("");
    setDescription("");
    setStatus("None");
  }

  return (
    <div className="add-container">
      <input
        placeholder="Add Title"
        className="add-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <textarea
        placeholder="Add Description"
        className="add-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <div className="add-status-container">
        <div className="add-status-text">Status</div>

        <div className="add-status-dropdown-container">
          <button className="add-status-dropdown active">{status}</button>

          <div className="dropdown-container active">
            <button className="status none" onClick={() => setStatus("None")}>
              None
            </button>

            <button className="status" onClick={() => setStatus("InProgress")}>
              InProgress
            </button>

            <button className="status" onClick={() => setStatus("Complete")}>
              Complete
            </button>
          </div>
        </div>
      </div>

      <div className="add-perfil"></div>

      <button onClick={handleSubmit}>Add Task</button>
    </div>
  );
}
