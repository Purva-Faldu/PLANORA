
// Select HTML Elements

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const filterButtons = document.querySelectorAll(".filter-btn");


// Store tasks

let tasks = [];
let currentFilter = "all";
let nextId = 1;


// Add New Task

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = taskInput.value.trim();
    let priority = taskPriority.value;

    if (name === "") {
        alert("Please enter a task name.");
        return;
    }

    let newTask = {
        id: nextId,
        name: name,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);
    nextId++;

    taskForm.reset();

    displayTasks();
    updateDashboard();

});


// Display Tasks

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "pending") {
            return task.completed === false;
        }

        if (currentFilter === "completed") {
            return task.completed === true;
        }

        return true;

    });

    if (filteredTasks.length === 0) {

        let message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No tasks found.";

        taskList.appendChild(message);
        return;
    }

    filteredTasks.forEach(function(task) {

        // Create task card

        let card = document.createElement("div");
        card.className = "task-card";

        if (task.completed) {
            card.classList.add("completed-task");
        }

        // Create task information

        let info = document.createElement("div");
        info.className = "task-info";

        // Checkbox

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            displayTasks();
            updateDashboard();

        });

        // Task name

        let name = document.createElement("span");
        name.className = "task-name";
        name.textContent = task.name;

        // Priority

        let priority = document.createElement("span");
        priority.className = "priority " + task.priority;
        priority.textContent = task.priority;

        // Add elements

        info.appendChild(checkbox);
        info.appendChild(name);
        info.appendChild(priority);

        // Buttons

        let actions = document.createElement("div");
        actions.className = "task-actions";

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            editTask(task.id);
        });

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        // Add everything to card

        card.appendChild(info);
        card.appendChild(actions);

        taskList.appendChild(card);

    });

}


// Edit Task

function editTask(id) {

    let task = tasks.find(function(item) {
        return item.id === id;
    });

    if (task === undefined) {
        return;
    }

    let newName = prompt("Enter updated task name:", task.name);

    if (newName !== null && newName.trim() !== "") {

        task.name = newName.trim();

        displayTasks();

    } else if (newName !== null) {

        alert("Task name cannot be empty.");

    }

}


// Delete Task

function deleteTask(id) {

    let confirmDelete = confirm("Do you want to delete this task?");

    if (confirmDelete) {

        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

        displayTasks();
        updateDashboard();

    }

}


// Update Dashboard

function updateDashboard() {

    let total = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    let pending = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

}


// Task Filters

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.getAttribute("data-filter");

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();

    });

});


// Initial Dashboard

displayTasks();
updateDashboard();
