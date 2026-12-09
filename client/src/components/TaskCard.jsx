
import { Pencil, Trash2, Calendar } from "lucide-react";

const TaskCard = ({ task, onEdit, onDelete }) => {
    return (
        <div className="task-card">
            <div className="task-card-header">
                <h3>{task.title}</h3>

                <div className="task-actions">
                    <button onClick={() => onEdit(task)}>
                        <Pencil size={17} />
                    </button>

                    <button onClick={() => onDelete(task._id)}>
                        <Trash2 size={17} />
                    </button>
                </div>
            </div>

            <p>{task.description || "No description provided."}</p>

            <div className="task-badges">
                <span className={`status-badge ${task.status.toLowerCase().replace(" ", "-")}`}>
                    {task.status}
                </span>

                <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                    {task.priority}
                </span>
            </div>

            {task.dueDate && (
                <div className="task-due-date">
                    <Calendar size={15} />
                    {new Date(task.dueDate).toLocaleDateString()}
                </div>
            )}
        </div>
    );
};

export default TaskCard;
