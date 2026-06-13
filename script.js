// ==============================
// TASK MANAGER APPLICATION
// WEEK 1 PROJECT
// ==============================

// Array to store all tasks
let tasks = [];

// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Task ID counter
let taskId = 1;

// Add button event listener
addButton.addEventListener("click", addTask);

// Function to add a task
function addTask() {

    const taskText = taskInput.value.trim();

    // Validation
    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    // Create task object
    const task = {
        id: taskId,
        name: taskText,
        completed: false
    };

    taskId++;

    // Add task to array
    tasks.push(task);

    // Clear input box
    taskInput.value = "";

    // Refresh display
    displayTasks();
}

// Function to display tasks
function displayTasks() {

    // Clear existing list
    taskList.innerHTML = "";

    // Loop through task array
    for (let i = 0; i < tasks.length; i++) {

        const task = tasks[i];

        // Create list item
        const li = document.createElement("li");

        li.textContent = task.name;

        // Apply completed style
        if (task.completed === true) {
            li.classList.add("completed");
        }

        // Complete button
        const completeButton =
            document.createElement("button");

        completeButton.textContent = "Complete";

        completeButton.addEventListener(
            "click",
            function () {
                completeTask(task.id);
            }
        );

        // Delete button
        const deleteButton =
            document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener(
            "click",
            function () {
                deleteTask(task.id);
            }
        );

        // Add buttons to list item
        li.appendChild(document.createTextNode(" "));
        li.appendChild(completeButton);

        li.appendChild(document.createTextNode(" "));
        li.appendChild(deleteButton);

        // Add list item to page
        taskList.appendChild(li);
    }

    // Display task statistics
    showStatistics();
}

// Function to mark task completed
function completeTask(id) {

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].id === id) {

            tasks[i].completed = true;
            break;
        }
    }

    displayTasks();
}

// Function to delete task
function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    displayTasks();
}

// Function to show statistics
function showStatistics() {

    let completedCount = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed === true) {
            completedCount++;
        }
    }

    console.log("Total Tasks: " + tasks.length);
    console.log("Completed Tasks: " + completedCount);
}

// Enter key support
taskInput.addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {
            addTask();
        }
    }
);

// Startup message
console.log("Task Manager Started");

// Example task object structure
/*
{
    id: 1,
    name: "Finish Homework",
    completed: false
}
*/