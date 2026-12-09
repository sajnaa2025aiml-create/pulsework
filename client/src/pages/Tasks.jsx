
import { useEffect, useState } from "react";

import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

import {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask
} from "../services/taskService";

import "./Tasks.css";

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await getAllTasks();
            setTasks(response.tasks || []);
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load tasks");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleCreate = async (taskData) => {
        try {
            const response = await createTask(taskData);
            setTasks((previous) => [response.task, ...previous]);
            setShowForm(false);
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to create task");
        }
    };

    const handleUpdate = async (taskData) => {
        try {
            const response = await updateTask(editingTask._id, taskData);

            setTasks((previous) =>
                previous.map((task) =>
                    task._id === editingTask._id ? response.task : task
                )
            );

            setEditingTask(null);
            setShowForm(false);
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update task");
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        try {
            await deleteTask(id);

            setTasks((previous) =>
                previous.filter((task) => task._id !== id)
            );

            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete task");
        }
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setShowForm(true);
    };

    const handleCancel = () => {
        setEditingTask(null);
        setShowForm(false);
    };

    const handleFormSubmit = (taskData) => {
        if (editingTask) {
            handleUpdate(taskData);
        } else {
            handleCreate(taskData);
        }
    };

    return (
        <div className="tasks-page">

            <div className="tasks-header">
                <div>
                    <h1>My Tasks</h1>
                    <p>Manage and organize your work.</p>
                </div>

                <button
                    className="add-task-btn"
                    onClick={() => {
                        setEditingTask(null);
                        setShowForm(!showForm);
                    }}
                >
                    + Add Task
                </button>
            </div>

            {error && <p className="error-banner">{error}</p>}

            {showForm && (
                <TaskForm
                    onSubmit={handleFormSubmit}
                    editingTask={editingTask}
                    onCancel={handleCancel}
                />
            )}

            {loading ? (
                <p>Loading tasks...</p>
            ) : tasks.length === 0 ? (
                <p>No tasks found. Create your first task!</p>
            ) : (
                <div className="task-list">
                    {tasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

        </div>
    );
};

export default Tasks;
