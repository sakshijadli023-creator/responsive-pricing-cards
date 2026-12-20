const taskInput = document.getElementById("task-input");
const todoForm = document.getElementById("todo-form");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const emptyMessage = document.getElementById("empty-message");
const filterButtons = document.querySelectorAll(".filter");
const completedCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

// Load tasks from LocalStorage
let tasks = [];

try {
    const savedTasks = localStorage.getItem("myTasks");
    tasks = savedTasks ? JSON.parse(savedTasks) : [];

    if (!Array.isArray(tasks)) {
        tasks = [];
    }
} catch (error) {
    tasks = [];
}

let currentFilter = "all";

// Save tasks in LocalStorage
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Display tasks
function renderTasks() {

    taskList.replaceChildren();

    const filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        // Task text
        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();
            renderTasks();

        });

        li.append(checkbox, span, deleteBtn);

        taskList.appendChild(li);

    });

    // Update task statistics
const completedTasks = tasks.filter(task => task.completed).length;

const pendingTasks = tasks.length - completedTasks;

taskCount.textContent = `Total: ${tasks.length}`;

completedCount.textContent = `Completed: ${completedTasks}`;

pendingCount.textContent = `Pending: ${pendingTasks}`;

// Update progress bar
const progress = tasks.length === 0
    ? 0
    : Math.round((completedTasks / tasks.length) * 100);

progressText.textContent = `${progress}%`;
progressFill.style.width = `${progress}%`;

    // Empty message
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";
}

// Add new task
todoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

// Filter tasks
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();

    });

});

// Initial display
renderTasks();