import type { Task } from "../utils/types";
import "./TasksContainer.css";

type TasksContainerProps = {
  tasks: Task[];
};

export function TasksContainer({ tasks }: TasksContainerProps) {
  return (
    <div className="tasks-container">
      {tasks.map((task) => (
        <div className="task" key={task.id}>
          <div className="task-title">{task.title}</div>

          <div className="task-info-container">
            <div className="task-id">{task.id}</div>

            <div className="task-status">{task.status}</div>

            <button className="task-edit">EDIT</button>
          </div>

          <div className="task-perfil"></div>

          <button className="task-delete">X</button>
        </div>
      ))}
    </div>
  );
}
