// Get the HTML elements that JavaScript needs to work with.
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const taskList = document.getElementById("taskList");
const filterSelect = document.getElementById("filterSelect");
const emptyMessage = document.getElementById("emptyMessage");

// Load saved tasks from the browser. If none exist, start with an empty array.
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];

// Run these functions when the page first opens.
renderTasks();

taskForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop the form from refreshing the page.

  const taskName = taskInput.value.trim();

  if (taskName === "") {
    return;
  }

  const newTask = {
    id: Date.now(),
    name: taskName,
    priority: priorityInput.value,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskInput.focus();
});

filterSelect.addEventListener("change", renderTasks);

function saveTasks() {
  localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  const filter = filterSelect.value;
  const visibleTasks = tasks.filter(function (task) {
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  visibleTasks.forEach(function (task) {
    const item = document.createElement("li");
    item.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task as completed");
    checkbox.addEventListener("change", function () {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const details = document.createElement("div");
    details.className = "task-details";

    const name = document.createElement("div");
    name.className = task.completed ? "task-name done" : "task-name";
    name.textContent = task.name;

    const priority = document.createElement("span");
    priority.className = "priority";
    priority.textContent = "Priority: " + task.priority;

    details.appendChild(name);
    details.appendChild(priority);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (currentTask) {
        return currentTask.id !== task.id;
      });
      saveTasks();
      renderTasks();
    });

    item.appendChild(checkbox);
    item.appendChild(details);
    item.appendChild(deleteButton);
    taskList.appendChild(item);
  });

  emptyMessage.style.display = visibleTasks.length === 0 ? "block" : "none";

  document.getElementById("totalCount").textContent = tasks.length;
  document.getElementById("pendingCount").textContent =
    tasks.filter(task => !task.completed).length;
  document.getElementById("completedCount").textContent =
    tasks.filter(task => task.completed).length;
}
