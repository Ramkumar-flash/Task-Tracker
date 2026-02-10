const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("taskCounter");
const addTaskBtn = document.getElementById("addTaskBtn");
const themeToggle = document.getElementById("themeToggle");

window.onload = loadTasks;

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    createTaskElement(text);
    saveTask(text);

    taskInput.value = "";
    updateCounter();
}

function createTaskElement(text, completed=false) {

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = text;

    if (completed) span.classList.add("completed");

    span.onclick = () => {
        span.classList.toggle("completed");
        updateStorage();
        updateCounter();
    };

    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete-btn");

    delBtn.onclick = () => {
        li.remove();
        updateStorage();
        updateCounter();
    };

    li.append(span, delBtn);
    taskList.appendChild(li);
}

function saveTask(text) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({text, completed:false});
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(t => createTaskElement(t.text, t.completed));
    updateCounter();
}

function updateStorage() {
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.querySelector("span").classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    const total = document.querySelectorAll("#taskList li").length;
    const completed = document.querySelectorAll(".completed").length;
    counter.innerText = `Total: ${total} | Completed: ${completed}`;
}

function filterTasks(type) {
    document.querySelectorAll("#taskList li").forEach(li => {
        const done = li.querySelector("span").classList.contains("completed");

        if (type === "all") li.style.display = "flex";
        if (type === "completed") li.style.display = done ? "flex" : "none";
        if (type === "pending") li.style.display = !done ? "flex" : "none";
    });
}

themeToggle.onclick = () => {
    document.body.classList.toggle("dark-mode");
};
