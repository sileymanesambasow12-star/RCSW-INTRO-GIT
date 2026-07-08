const taskForm = document.querySelector("#task-form");
const titleInput = document.querySelector("#title-input");
const ownerInput = document.querySelector("#owner-input");
const tasksList = document.querySelector("#tasks-list");
const message = document.querySelector("#message");

function setMessage(text) {
  message.textContent = text;
}

function renderTask(task) {
  const item = document.createElement("li");
  item.className = task.done ? "task task-done" : "task";

  item.innerHTML = `
    <div>
      <strong>${task.title}</strong>
      <span>Responsable : ${task.owner}</span>
    </div>
    <button data-id="${task.id}" type="button">
      ${task.done ? "Reouvrir" : "Terminer"}
    </button>
  `;

  return item;
}

function renderTasks(tasks) {
  tasksList.replaceChildren(...tasks.map(renderTask));
}

async function loadTasks() {
  const response = await fetch("/api/tasks");
  const data = await response.json();
  renderTasks(data.tasks);
}

async function addTask(event) {
  event.preventDefault();

  const title = titleInput.value;
  const owner = ownerInput.value;

  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, owner })
  });

  if (!response.ok) {
    const data = await response.json();
    setMessage(data.error || "Impossible d'ajouter la tache.");
    return;
  }

  titleInput.value = "";
  ownerInput.value = "";
  setMessage("Tache ajoutee.");
  await loadTasks();
}

async function toggleTask(event) {
  const button = event.target.closest("button[data-id]");

  if (!button) {
    return;
  }

  await fetch(`/api/tasks/${button.dataset.id}`, { method: "PATCH" });
  await loadTasks();
}

taskForm.addEventListener("submit", addTask);
tasksList.addEventListener("click", toggleTask);
loadTasks();
