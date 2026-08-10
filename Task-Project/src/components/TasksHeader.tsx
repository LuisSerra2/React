import "./TaskHeader.css";

export function TasksHeader() {
  return (
    <div className="tasks-header-container">
      <input placeholder="Search..." className="inputField-container"></input>
      <button className="filter-button"> FILTER</button>
      <button className="add-button">+ADD</button>
    </div>
  );
}
