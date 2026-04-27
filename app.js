"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const form = document.getElementById("todo-form");
const taskInput = document.getElementById("taskName");
const dateInput = document.getElementById("dueDate");
const list = document.getElementById("task-list");
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function renderTasks() {
    list.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        const checked = document.createElement("input");
        checked.type = "checked";
        checked.checked = task.Completed;
    });
}
//# sourceMappingURL=app.js.map