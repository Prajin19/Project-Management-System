import { useEffect, useMemo, useState } from "react";
import { Calendar as CalendarIcon, XIcon } from "lucide-react";
import { useDispatch } from "react-redux";
import { format } from "date-fns";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import { updateTask } from "../features/workspaceSlice";
import api from "../configs/api";
import { getAssigneeOptions } from "../utils/taskUtils";

const toDateInput = (value) => (value ? new Date(value).toISOString().slice(0, 10) : "");

const formFromTask = (task) => ({
    title: task?.title || "",
    description: task?.description || "",
    type: task?.type || "TASK",
    status: task?.status || "TODO",
    priority: task?.priority || "MEDIUM",
    assigneeId: task?.assigneeId || "",
    due_date: toDateInput(task?.due_date),
});

export default function EditTaskDialog({ isOpen, onClose, task, project }) {
    const { getToken } = useAuth();
    const dispatch = useDispatch();

    const [formData, setFormData] = useState(() => formFromTask(task));
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Start from the task's current values each time the dialog opens.
    useEffect(() => {
        if (isOpen) setFormData(formFromTask(task));
    }, [isOpen, task]);

    const assigneeOptions = useMemo(() => getAssigneeOptions(project, task), [project, task]);
    const original = useMemo(() => formFromTask(task), [task]);

    // Only send fields that changed, so an unchanged assignee or past due date
    // is never re-validated.
    const changes = Object.fromEntries(
        Object.entries(formData).filter(([key, value]) => value !== original[key])
    );
    const hasChanges = Object.keys(changes).length > 0;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!hasChanges) {
            onClose();
            return;
        }
        setIsSubmitting(true);
        try {
            const { data } = await api.put(`/api/tasks/${task.id}`, changes, { headers: { Authorization: `Bearer ${await getToken()}` } });
            dispatch(updateTask(data.task));
            toast.success(data.message);
            onClose();
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen || !task) return null;

    const inputClasses = "w-full rounded dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-zinc-900 dark:text-zinc-200 text-sm mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 dark:bg-black/60 backdrop-blur" onClick={onClose}>
            <div role="dialog" aria-modal="true" aria-labelledby="edit-task-title" onClick={(e) => e.stopPropagation()} className="relative bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-lg shadow-lg w-full max-w-md p-6 text-zinc-900 dark:text-white max-h-[90vh] overflow-y-auto">
                <button type="button" onClick={onClose} aria-label="Close" className="absolute top-3 right-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200">
                    <XIcon className="size-5" />
                </button>
                <h2 id="edit-task-title" className="text-xl font-bold mb-4">Edit Task</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1">
                        <label htmlFor="edit-title" className="text-sm font-medium">Title</label>
                        <input id="edit-title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className={inputClasses} required />
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="edit-description" className="text-sm font-medium">Description</label>
                        <textarea id="edit-description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className={inputClasses + " h-24"} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label htmlFor="edit-type" className="text-sm font-medium">Type</label>
                            <select id="edit-type" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className={inputClasses}>
                                <option value="BUG">Bug</option>
                                <option value="FEATURE">Feature</option>
                                <option value="TASK">Task</option>
                                <option value="IMPROVEMENT">Improvement</option>
                                <option value="OTHER">Other</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label htmlFor="edit-priority" className="text-sm font-medium">Priority</label>
                            <select id="edit-priority" value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })} className={inputClasses}>
                                <option value="LOW">Low</option>
                                <option value="MEDIUM">Medium</option>
                                <option value="HIGH">High</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label htmlFor="edit-assignee" className="text-sm font-medium">Assignee</label>
                            <select id="edit-assignee" value={formData.assigneeId} onChange={(e) => setFormData({ ...formData, assigneeId: e.target.value })} className={inputClasses}>
                                {assigneeOptions.map((person) => (
                                    <option key={person.id} value={person.id}>{person.label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label htmlFor="edit-status" className="text-sm font-medium">Status</label>
                            <select id="edit-status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className={inputClasses}>
                                <option value="TODO">To Do</option>
                                <option value="IN_PROGRESS">In Progress</option>
                                <option value="DONE">Done</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="edit-due" className="text-sm font-medium">Due Date</label>
                        <div className="flex items-center gap-2">
                            <CalendarIcon className="size-5 text-zinc-500 dark:text-zinc-400" />
                            <input id="edit-due" type="date" value={formData.due_date} onChange={(e) => setFormData({ ...formData, due_date: e.target.value })} className={inputClasses} required />
                        </div>
                        {formData.due_date && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">{format(new Date(formData.due_date), "PPP")}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button type="button" onClick={onClose} className="rounded border border-zinc-300 dark:border-zinc-700 px-5 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition">
                            Cancel
                        </button>
                        <button type="submit" disabled={isSubmitting || !hasChanges} className="rounded px-5 py-2 text-sm bg-gradient-to-br from-blue-500 to-blue-600 hover:opacity-90 text-white dark:text-zinc-200 transition disabled:opacity-50 disabled:cursor-not-allowed">
                            {isSubmitting ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
