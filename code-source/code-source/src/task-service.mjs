import { tasks } from "./tasks-store.mjs";

function generateId() {
  return String(Date.now());
}

export function formatTask(task) {  
  return {    
    id: task.id,  
      title: task.title,  
        owner: task.owner,  
          done: task.done,  
            tags: task.tags || []  }; 
          }

export function listTasks() {
  return tasks.map(formatTask);
}

export function getTaskById(id) {
  const task = tasks.find((item) => item.id === id);
  return task ? formatTask(task) : null;
}

export function createTask(payload) {
 const tags = String(payload.tags || "")  .split(",")  .map((tag) => tag.trim())  .filter(Boolean);

  const task = {  id: generateId(),  title,  owner,  done: false,  tags };

  tasks.unshift(task);
  return formatTask(task);
}

export function toggleTask(id) {
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return null;
  }

  task.done = !task.done;
  return formatTask(task);
}
