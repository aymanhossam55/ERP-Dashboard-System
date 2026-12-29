import React, { useState } from "react";
import { Calendar, Clock, Star, Plus, Edit, Trash, Target, CheckCircle, Circle } from "lucide-react";
import { Form, Input, DatePicker, Select, Button } from "antd";
import dayjs from "dayjs";

import useFetchTodos from "../../hooks/todo/AllToDo";
import useAddTodo from "../../hooks/todo/AddTodo";
import useUpdateTodo from "../../hooks/todo/updateTodo";
import useDeleteTodo from "../../hooks/todo/DeleteTodo";

interface Task {
    id: number;
    title: string;
    description?: string;
    due_date?: string;
    priority: "low" | "medium" | "high";
    category?: string;
    status: "pending" | "completed";
}

const ToDoList: React.FC = () => {
    const { data, isLoading } = useFetchTodos();
    const { mutate: addMutate } = useAddTodo();
    const { mutate: updateMutate } = useUpdateTodo();
    const { mutate: deleteMutate } = useDeleteTodo();

    const [newTask, setNewTask] = useState<Task>({
        id: 0,
        title: "",
        description: "",
        due_date: "",
        priority: "medium",
        category: "",
        status: "pending",
    });

    const [showAddForm, setShowAddForm] = useState(false);
    const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "completed">("all");
    const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
    const [editingTask, setEditingTask] = useState<Partial<Task>>({});

    const { TextArea } = Input;
    const { Option } = Select;

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high":
                return "bg-red-100 text-red-800 border-red-200";
            case "medium":
                return "bg-yellow-100 text-yellow-800 border-yellow-200";
            case "low":
                return "bg-green-100 text-green-800 border-green-200";
            default:
                return "bg-gray-100 text-gray-800 border-gray-200";
        }
    };

    const handleToggleStatus = (task: Task) => {
        const newStatus = task.status === "completed" ? "pending" : "completed";
        updateMutate({
            id: task.id,
            original: task,
            updated: { status: newStatus },
        });
    };

    const handleDelete = (task: Task) => {
        deleteMutate(task.id);
    };

    const addTask = () => {
        if (newTask.title.trim()) {
            const { id, ...taskToSend } = newTask;
            addMutate(taskToSend);
            setNewTask({
                id: 0,
                title: "",
                description: "",
                due_date: "",
                priority: "medium",
                category: "",
                status: "pending",
            });
            setShowAddForm(false);
        }
    };

    const handleEditTask = (task: Task) => {
        setEditingTaskId(task.id);
        setEditingTask({ ...task });
    };

    const handleSaveEdit = () => {
        if (!editingTaskId || !editingTask.title?.trim()) return;

        const originalTask = data?.data.tasks.find((t: Task) => t.id === editingTaskId);
        if (!originalTask) return;

        updateMutate({
            id: editingTaskId,
            original: originalTask,
            updated: editingTask,
        });

        setEditingTaskId(null);
        setEditingTask({});
    };

    const handleCancelEdit = () => {
        setEditingTaskId(null);
        setEditingTask({});
    };

    // Filter and sort tasks: pending tasks first, then completed tasks
    const filteredTasks = data?.data.tasks
        .filter((task: Task) => {
            if (filterStatus === "all") return true;
            return task.status === filterStatus;
        })
        .sort((a: Task, b: Task) => {
            // Sort by status: pending (0) comes before completed (1)
            const statusOrder = { pending: 0, completed: 1 };
            return statusOrder[a.status] - statusOrder[b.status];
        });

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
                <div className="mx-auto">
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
                        <div className="flex items-center justify-center py-12">
                            <Clock
                                size={48}
                                className="animate-spin text-slate-300"
                            />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
            <div className="mx-auto">
                {/* Header */}
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="mb-2 text-3xl font-bold text-slate-800">My Tasks</h1>
                            <p className="text-slate-600">Stay organized and never forget a task</p>
                        </div>
                        <button
                            onClick={() => setShowAddForm(true)}
                            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#103C5B] to-[#1a5a7a] px-6 py-3 font-medium text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
                        >
                            <Plus size={20} />
                            Add Task
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 p-6 text-white transition-all duration-300 hover:scale-105 hover:shadow-xl">
                            <div className="absolute right-0 top-0 -mr-4 -mt-4 h-16 w-16 rounded-full bg-white/10"></div>
                            <div className="relative">
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-3xl font-bold">{data?.data.stats.total_tasks}</span>
                                    <div className="rounded-full bg-white/20 p-2">
                                        <Target size={20} />
                                    </div>
                                </div>
                                <div className="font-medium text-indigo-100">Total Tasks</div>
                            </div>
                        </div>

                        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 text-white transition-all duration-300 hover:scale-105 hover:shadow-xl">
                            <div className="absolute right-0 top-0 -mr-4 -mt-4 h-16 w-16 rounded-full bg-white/10"></div>
                            <div className="relative">
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-3xl font-bold">{data?.data.stats.total_completed}</span>
                                    <div className="rounded-full bg-white/20 p-2">
                                        <CheckCircle size={20} />
                                    </div>
                                </div>
                                <div className="font-medium text-emerald-100">Completed</div>
                            </div>
                        </div>

                        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 p-6 text-white transition-all duration-300 hover:scale-105 hover:shadow-xl">
                            <div className="absolute right-0 top-0 -mr-4 -mt-4 h-16 w-16 rounded-full bg-white/10"></div>
                            <div className="relative">
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-3xl font-bold">{data?.data.stats.total_pending}</span>
                                    <div className="rounded-full bg-white/20 p-2">
                                        <Circle size={20} />
                                    </div>
                                </div>
                                <div className="font-medium text-orange-100">In Progress</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filter */}
                <div className="mb-4 flex gap-2">
                    {["all", "pending", "completed"].map((status) => {
                        const isActive = filterStatus === status;
                        const baseStyles = "rounded-full px-4 py-2 text-sm font-medium transition-all border shadow-sm";
                        const activeStyles =
                            status === "completed"
                                ? "bg-emerald-100 text-emerald-700 border-emerald-300"
                                : status === "pending"
                                  ? "bg-amber-100 text-amber-700 border-amber-300"
                                  : "bg-blue-100 text-blue-700 border-blue-300";
                        const inactiveStyles = "bg-white text-slate-500 border-slate-200 hover:bg-slate-100";

                        return (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status as any)}
                                className={`${baseStyles} ${isActive ? activeStyles : inactiveStyles}`}
                            >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                        );
                    })}
                </div>

                {/* Add Form */}
                {showAddForm && (
                    <div className="relative mb-8 overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50 to-blue-50/30 p-8 shadow-2xl shadow-slate-200/50 backdrop-blur-sm">
                        {/* Decorative Elements */}
                        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-blue-100/30 to-purple-100/30 blur-2xl"></div>
                        <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-gradient-to-tr from-indigo-100/40 to-cyan-100/40 blur-xl"></div>

                        <div className="relative z-10">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="h-3 w-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-200"></div>
                                <h3 className="bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-2xl font-bold text-transparent">
                                    Create New Task
                                </h3>
                                <div className="h-px flex-1 bg-gradient-to-r from-slate-200 via-blue-100 to-transparent"></div>
                            </div>

                            <Form
                                layout="vertical"
                                onFinish={addTask}
                                initialValues={{
                                    title: newTask.title,
                                    due_date: newTask.due_date ? dayjs(newTask.due_date) : null,
                                    priority: newTask.priority,
                                    category: newTask.category,
                                    description: newTask.description,
                                }}
                                onValuesChange={(changedValues, allValues) => {
                                    const updatedTask = {
                                        ...newTask,
                                        ...allValues,
                                        due_date: allValues.due_date ? dayjs(allValues.due_date).format("YYYY-MM-DD") : "",
                                    };
                                    setNewTask(updatedTask);
                                }}
                            >
                                <div className="space-y-6">
                                    {/* Task Title - Full Width */}
                                    <div className="group">
                                        <Form.Item
                                            name="title"
                                            label={
                                                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                    <span className="h-2 w-2 rounded-full bg-red-400"></span>
                                                    Task Title
                                                </span>
                                            }
                                            rules={[{ required: true, message: "Please enter a task title" }]}
                                        >
                                            <Input
                                                placeholder="What needs to be done?"
                                                className="h-14 rounded-2xl border-2 border-slate-200/60 bg-white/80 px-6 text-lg font-medium backdrop-blur-sm transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300/60 focus:border-blue-400 focus:shadow-lg focus:shadow-blue-100/50"
                                            />
                                        </Form.Item>
                                    </div>

                                    {/* Due Date and Priority Row */}
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div className="group">
                                            <Form.Item
                                                name="due_date"
                                                rules={[{ required: true }]}
                                                label={
                                                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                        <span className="h-2 w-2 rounded-full bg-orange-400"></span>
                                                        Due Date
                                                    </span>
                                                }
                                            >
                                                <DatePicker
                                                    className="h-12 w-full rounded-2xl border-2 border-slate-200/60 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:border-blue-300/60 focus:border-blue-400"
                                                    format="YYYY-MM-DD"
                                                    placeholder="Select deadline"
                                                />
                                            </Form.Item>
                                        </div>

                                        <div className="group">
                                            <Form.Item
                                                name="priority"
                                                label={
                                                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                        <span className="h-2 w-2 rounded-full bg-green-400"></span>
                                                        Priority Level
                                                    </span>
                                                }
                                                rules={[{ required: true }]}
                                            >
                                                <Select
                                                    className="h-12 rounded-2xl"
                                                    placeholder="Choose priority"
                                                >
                                                    <Option value="low">
                                                        <div className="flex items-center gap-3 py-1">
                                                            <span className="h-3 w-3 rounded-full bg-green-400"></span>
                                                            <span className="font-medium">Low Priority</span>
                                                        </div>
                                                    </Option>
                                                    <Option value="medium">
                                                        <div className="flex items-center gap-3 py-1">
                                                            <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
                                                            <span className="font-medium">Medium Priority</span>
                                                        </div>
                                                    </Option>
                                                    <Option value="high">
                                                        <div className="flex items-center gap-3 py-1">
                                                            <span className="h-3 w-3 rounded-full bg-red-400"></span>
                                                            <span className="font-medium">High Priority</span>
                                                        </div>
                                                    </Option>
                                                </Select>
                                            </Form.Item>
                                        </div>
                                    </div>

                                    {/* Category - Full Width */}
                                    <div className="group">
                                        <Form.Item
                                            name="category"
                                            label={
                                                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                    <span className="h-2 w-2 rounded-full bg-purple-400"></span>
                                                    Category
                                                    <span className="text-xs font-normal text-slate-500">(optional)</span>
                                                </span>
                                            }
                                        >
                                            <Input
                                                placeholder="e.g., Work, Personal, Shopping..."
                                                className="h-12 rounded-2xl border-2 border-slate-200/60 bg-white/80 px-6 font-medium backdrop-blur-sm transition-all duration-300 placeholder:text-slate-400 hover:border-purple-300/60 focus:border-purple-400 focus:shadow-lg focus:shadow-purple-100/50"
                                            />
                                        </Form.Item>
                                    </div>

                                    {/* Description - Full Width */}
                                    <div className="group">
                                        <Form.Item
                                            name="description"
                                            label={
                                                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                    <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
                                                    Description
                                                    <span className="text-xs font-normal text-slate-500">(optional)</span>
                                                </span>
                                            }
                                        >
                                            <TextArea
                                                rows={4}
                                                placeholder="Add any additional details or notes..."
                                                className="resize-none rounded-2xl border-2 border-slate-200/60 bg-white/80 px-6 py-4 font-medium backdrop-blur-sm transition-all duration-300 placeholder:text-slate-400 hover:border-cyan-300/60 focus:border-cyan-400 focus:shadow-lg focus:shadow-cyan-100/50"
                                            />
                                        </Form.Item>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="mt-8 flex flex-col gap-4 border-t border-slate-200/50 pt-6 sm:flex-row">
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        className="group h-14 flex-1 rounded-2xl border-0 px-8 font-semibold text-white shadow-lg shadow-blue-200/50 transition-all duration-300  sm:flex-none"
                                    >
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="h-2 w-2 rounded-full bg-white transition-transform group-hover:scale-110"></span>
                                            Add Task
                                        </span>
                                    </Button>
                                    <Button
                                        onClick={() => setShowAddForm(false)}
                                        className="h-14 flex-1 rounded-2xl border-2 border-slate-200/60 bg-white/80 px-8 font-semibold text-slate-700 shadow-md backdrop-blur-sm transition-all duration-300  hover:border-slate-300/60 hover:bg-slate-50 hover:shadow-lg sm:flex-none"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </Form>
                        </div>
                    </div>
                )}

                {/* Task List */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
                    <div className="space-y-3">
                        {filteredTasks?.map((task) => (
                            <div
                                key={task.id}
                                className={`rounded-xl border p-4 transition-all duration-200 hover:shadow-md ${
                                    task.status === "completed" ? "border-green-200 bg-green-50" : "border-slate-200 bg-white shadow-sm"
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                        {editingTaskId === task.id ? (
                                            <div className="space-y-3">
                                                <input
                                                    type="text"
                                                    value={editingTask.title}
                                                    onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#103C5B]"
                                                    placeholder="Task title"
                                                />
                                                <textarea
                                                    value={editingTask.description}
                                                    onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#103C5B]"
                                                    placeholder="Description"
                                                    rows={2}
                                                />
                                                <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                                                    <DatePicker
                                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                                        onChange={(date) =>
                                                            setEditingTask({
                                                                ...editingTask,
                                                                due_date: date ? dayjs(date).format("YYYY-MM-DD") : "",
                                                            })
                                                        }
                                                        value={editingTask.due_date ? dayjs(editingTask.due_date) : null}
                                                        format="YYYY-MM-DD"
                                                        placeholder="Due date"
                                                        size="small"
                                                    />
                                                    <select
                                                        value={editingTask.priority}
                                                        onChange={(e) =>
                                                            setEditingTask({
                                                                ...editingTask,
                                                                priority: e.target.value as Task["priority"],
                                                            })
                                                        }
                                                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#103C5B]"
                                                    >
                                                        <option value="low">Low Priority</option>
                                                        <option value="medium">Medium Priority</option>
                                                        <option value="high">High Priority</option>
                                                    </select>
                                                    <input
                                                        type="text"
                                                        value={editingTask.category}
                                                        onChange={(e) => setEditingTask({ ...editingTask, category: e.target.value })}
                                                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#103C5B]"
                                                        placeholder="Category"
                                                    />
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={handleSaveEdit}
                                                        className="rounded-lg bg-[#103C5B] px-4 py-2 text-sm text-white hover:bg-[#0f3449]"
                                                    >
                                                        Save
                                                    </button>
                                                    <button
                                                        onClick={handleCancelEdit}
                                                        className="rounded-lg bg-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-300"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <h4
                                                    className={`mb-2 font-medium ${
                                                        task.status === "completed" ? "text-slate-500 line-through" : "text-slate-800"
                                                    }`}
                                                >
                                                    {task.title}
                                                </h4>
                                                {task.description && (
                                                    <p
                                                        className={`mb-3 text-sm ${
                                                            task.status === "completed" ? "text-slate-400 line-through" : "text-slate-600"
                                                        }`}
                                                    >
                                                        {task.description}
                                                    </p>
                                                )}
                                                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                                                    {task.due_date && (
                                                        <div className="flex items-center gap-1">
                                                            <Calendar size={14} />
                                                            {task.due_date}
                                                        </div>
                                                    )}
                                                    <span className={`rounded-full border px-2 py-1 text-xs ${getPriorityColor(task.priority)}`}>
                                                        {task.priority}
                                                    </span>
                                                    {task.category && (
                                                        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
                                                            {task.category}
                                                        </span>
                                                    )}
                                                    <span
                                                        className={`rounded-full px-2 py-1 text-xs font-medium ${
                                                            task.status === "completed"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-amber-100 text-amber-700"
                                                        }`}
                                                    >
                                                        {task.status}
                                                    </span>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {editingTaskId !== task.id && (
                                            <>
                                                <button
                                                    className="rounded-full bg-slate-100 p-2 text-slate-600 transition-all hover:bg-slate-200 hover:text-slate-800"
                                                    onClick={() => handleEditTask(task)}
                                                >
                                                    <Edit size={18} />
                                                </button>
                                                <div
                                                    className={`cursor-pointer rounded-full p-2 transition-all ${
                                                        task.status === "completed"
                                                            ? "bg-[#103C5B] text-white shadow-md"
                                                            : "bg-slate-100 text-slate-400"
                                                    }`}
                                                    onClick={() => handleToggleStatus(task)}
                                                >
                                                    <Star
                                                        size={18}
                                                        fill={task.status === "completed" ? "currentColor" : "none"}
                                                    />
                                                </div>

                                                <div
                                                    className={`cursor-pointer rounded-full p-2 transition-all ${
                                                        task.status === "completed" ? "bg-red-500 text-white shadow-md" : "bg-red-500 text-white"
                                                    }`}
                                                    onClick={() => handleDelete(task)}
                                                >
                                                    <Trash size={18} />
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {(!filteredTasks || filteredTasks.length === 0) && (
                            <div className="py-12 text-center">
                                <Clock
                                    size={48}
                                    className="mx-auto mb-4 text-slate-300"
                                />
                                <p className="text-lg text-slate-500">No tasks found</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ToDoList;
