
import { useEffect, useState } from "react";

const TaskForm = ({ onSubmit, editingTask, onCancel }) => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "To do",
        priority: "Medium",
        dueDate: ""
    });

    useEffect(() => {
        if (editingTask) {
            setFormData({
                title: editingTask.title || "",
                description: editingTask.description || "",
                status: editingTask.status || "To do",
                priority: editingTask.priority || "Medium",
                dueDate: editingTask.dueDate
                    ? new Date(editingTask.dueDate).toISOString().split("T")[0]
                    : ""
            });
        } else {
            setFormData({
                title: "",
                description: "",
                status: "To do",
                priority: "Medium",
                dueDate: ""
            });
        }
    }, [editingTask]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            ...formData,
            dueDate: formData.dueDate || null
        });
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>{editingTask ? "Update Task" : "Create New Task"}</h2>

            <label>Task Title</label>
            <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                minLength={3}
                maxLength={120}
                required
            />

            <label>Description</label>
            <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
            />

            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
                <option value="To do">To do</option>
                <option value="Doing">Doing</option>
                <option value="Done">Done</option>
            </select>

            <label>Priority</label>
            <select name="priority" value={formData.priority} onChange={handleChange}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
            </select>

            <label>Due Date</label>
            <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
            />

            <div className="task-form-actions">
                <button type="submit">
                    {editingTask ? "Update Task" : "Create Task"}
                </button>

                {editingTask && (
                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default TaskForm;
