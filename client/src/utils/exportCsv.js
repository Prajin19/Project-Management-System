// Builds a CSV file from a list of tasks and starts a download in the browser.
// Values are quoted per RFC 4180, and cells that start with = + - @ are
// prefixed with ' so spreadsheet apps don't run them as formulas.

import { isOverdue } from "./taskUtils.js";

const FORMULA_START = /^[=+\-@\t\r]/;

export const toCsvCell = (value) => {
    if (value === null || value === undefined) return "";
    let text = String(value);
    if (FORMULA_START.test(text)) text = `'${text}`;
    if (/[",\r\n]/.test(text)) text = `"${text.replace(/"/g, '""')}"`;
    return text;
};

const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
};

export const tasksToCsv = (tasks, now = new Date()) => {
    const header = ["Title", "Description", "Type", "Priority", "Status", "Assignee", "Assignee Email", "Due Date", "Overdue", "Comments", "Created At"];
    const rows = tasks.map((task) => [
        task.title,
        task.description,
        task.type,
        task.priority,
        task.status,
        task.assignee?.name,
        task.assignee?.email,
        formatDate(task.due_date),
        isOverdue(task, now) ? "Yes" : "No",
        task.comments?.length ?? 0,
        formatDate(task.createdAt),
    ]);
    return [header, ...rows].map((row) => row.map(toCsvCell).join(",")).join("\r\n");
};

export const downloadTasksCsv = (tasks, projectName = "project") => {
    const slug = projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
    const fileName = `${slug}-tasks-${new Date().toISOString().slice(0, 10)}.csv`;
    // BOM so Excel opens UTF-8 names correctly
    const blob = new Blob(["﻿" + tasksToCsv(tasks)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    return fileName;
};
