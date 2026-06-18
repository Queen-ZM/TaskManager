// ===============================
// TASK MANAGER APP (WEEK 1 + 2)
// ===============================

// Load tasks from localStorage OR empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// DOM elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Track task IDs
let taskId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;

// ===============================
// SAVE TO LOCAL STORAGE
// ===============================
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===============================
// ADD TASK
// ===============================
addButton.addEventListener("click", addTask);

// Function to add a task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    // Create task object
    const task = {
        id: taskId,
        name: text,
        completed: false
    };

    taskId++;

    // Add task to array
    tasks.push(task);

    // Clear input box
    taskInput.value = "";

    saveTasks();
    renderTasks();
}

// ===============================
// RENDER TASKS
// ===============================
function renderTasks() {
    taskList.innerHTML = "";

    // Loop through task array
    for (let i = 0; i < tasks.length; i++) {

        const task = tasks[i];

        // Create list item
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.textContent = task.name;

        // ===========================
        // COMPLETE BUTTON
        // ===========================
        const completeBtn = document.createElement("button");
        completeBtn.textContent = "Complete";
        completeBtn.classList.add("smallBtn");

        completeBtn.onclick = function () {
            toggleComplete(task.id);
        };

        // ===========================
        // DELETE BUTTON
        // ===========================
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("smallBtn");

        deleteBtn.onclick = function () {
            deleteTask(task.id);
        };

        // ===========================
        // EDIT BUTTON (WEEK 2)
        // ===========================
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("smallBtn");

        editBtn.onclick = function () {
            editTask(task.id);
        };

        li.appendChild(completeBtn);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        // Add list item to page
        taskList.appendChild(li);
    }

    updateStats();
}

// ===============================
// TOGGLE COMPLETE
// ===============================
function toggleComplete(id) {
    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].id === id) {
            tasks[i].completed = !tasks[i].completed;
            break;
        }
    }

    saveTasks();
    renderTasks();
}

// ===============================
// DELETE TASK
// ===============================
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// ===============================
// EDIT TASK (WEEK 2 FEATURE)
// ===============================
function editTask(id) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {

            let newName = prompt("Edit task:", tasks[i].name);

            if (newName !== null && newName.trim() !== "") {
                tasks[i].name = newName.trim();
            }

            break;
        }
    }

    saveTasks();
    renderTasks();
}

// ===============================
// STATS FUNCTION
// ===============================
function updateStats() {
    let completed = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completed++;
        }
    }

    console.log("Total Tasks:", tasks.length);
    console.log("Completed Tasks:", completed);
}

// ===============================
// ENTER KEY SUPPORT
// ===============================
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// ===============================
// INITIAL LOAD
// ===============================
renderTasks();