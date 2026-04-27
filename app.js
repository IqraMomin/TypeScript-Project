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
        const checkBox = document.createElement("input");
        checkBox.type = "checkbox";
        checkBox.checked = task.Completed;
        checkBox.addEventListener("change", () => {
            task.Completed = !task.Completed;
            saveTasks();
            renderTasks();
        });
        const span = document.createElement("span");
        span.textContent = `${task.name} (Due:${task.dueDate})`;
        if (task.Completed)
            span.classList.add("completed");
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });
        li.appendChild(checkBox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newTask = {
        id: Date.now(),
        name: taskInput.value,
        dueDate: dateInput.value,
        Completed: false
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    form.reset();
});
renderTasks();
export {};
//# sourceMappingURL=app.js.map