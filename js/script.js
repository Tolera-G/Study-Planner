// ===== 1. DOM SELECTORS =====
const taskForm = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const subjectInput = document.querySelector("#task-subject");
const dueInput = document.querySelector("#task-due");
const formError = document.querySelector("#form-error");

const taskList = document.querySelector("#task-list");
const emptyMessage = document.querySelector("#empty-message");
const taskCount = document.querySelector("#task-count");
const filterButtons = document.querySelectorAll(".filter-btn");
// ===== STORAGE =====
const STORAGE_KEY = "studyPlannerTasks";
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return [];

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}
// ===== 2. STATE =====
let tasks = loadTasks();
let currentFilter = "all";
// ===== 3. RENDER =====
function getVisibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter(function (task) {
      return !task.done;
    });
  }
  if (currentFilter === "completed") {
    return tasks.filter(function (task) {
      return task.done;
    });
  }
  return tasks;
}
function render() {
  taskList.innerHTML = "";
    const visibleTasks = getVisibleTasks();
      filterButtons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });
    emptyMessage.hidden = visibleTasks.length > 0;
  emptyMessage.textContent =
    tasks.length === 0
      ? "No tasks yet. Add your first one above."
      : "No tasks in this filter.";

    const doneCount = tasks.filter(function (task) {
    return task.done;
  }).length;
      if (tasks.length === 0) {
    taskCount.textContent = "No tasks";
  } else {
    taskCount.textContent = doneCount + " of " + tasks.length + " done";
  }

  visibleTasks.forEach(function (task) {
    const li = document.createElement("li");
    li.className = task.done ? "task done" : "task";

    const info = document.createElement("div");
    info.className = "task-info";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const meta = document.createElement("span");
    meta.className = "task-meta";
    meta.textContent = [task.subject, task.due ? "Due " + task.due : ""]
      .filter(Boolean)
      .join(" · ");

    info.append(title, meta);
        const actions = document.createElement("div");
    actions.className = "task-actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.id = task.id;
    deleteBtn.dataset.action = "delete";
        const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.className = "btn-done";
    doneBtn.textContent = task.done ? "Undo" : "Done";
    doneBtn.dataset.id = task.id;
    doneBtn.dataset.action = "done";
    actions.append(doneBtn, deleteBtn);

    li.append(info, actions);
    taskList.append(li);
  });
  filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;
    render();
  });
});
}
// ===== 4. EVENT LISTENERS =====
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const subject = subjectInput.value.trim();
  const due = dueInput.value;

  if (title === "") {
    formError.textContent = "Please enter a task title.";
    return;
  }

  const newTask = {
    id: Date.now(),
    title: title,
    subject: subject,
    due: due,
    done: false,
  };
  tasks = [...tasks, newTask];
    saveTasks();
  render();

  formError.textContent = "";
  titleInput.value = "";
  subjectInput.value = "";
  dueInput.value = "";
});
taskList.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

    const id = Number(button.dataset.id);
  const action = button.dataset.action;
    if (action === "delete") {
    tasks = tasks.filter(function (task) {
      return task.id !== id;
    });
        saveTasks();
    render();
  }
    if (action === "done") {
    tasks = tasks.map(function (task) {
      return task.id === id ? { ...task, done: !task.done } : task;
    });
        saveTasks();
    render();
  }
});
// ===== 5. STARTUP =====
render();