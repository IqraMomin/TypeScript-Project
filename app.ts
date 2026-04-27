interface Task{
    id:number;
    taskName:string;
    dueDate:string;
    Completed:boolean
}
const form = document.getElementById("todo-form") as HTMLFormElement;
const taskInput = document.getElementById("taskName") as HTMLInputElement;
const dateInput = document.getElementById("dueDate") as HTMLInputElement;
const list = document.getElementById("task-list") as HTMLUListElement;

let tasks: Task[] = JSON.parse(localStorage.getItem("tasks")||"[]"); 

function saveTasks() : void{
    localStorage.setItem("tasks",JSON.stringify(tasks))
}

function renderTasks():void{
    list.innerHTML = "";
    tasks.forEach(task=>{
        const li = document.createElement("li");

        const checked = document.createElement("input");
        checked.type = "checked";
        checked.checked = task.Completed;
    })
}


