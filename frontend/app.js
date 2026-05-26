const API_URL = "http://localhost:3011/todos";

const todoInput = document.querySelector(".todoInput");
const todoBtn = document.querySelector(".todoBtn");
const todoLower = document.querySelector(".todoLower");

document.addEventListener("DOMContentLoaded", fetchTodos);

todoBtn.addEventListener("click", addTodo);

todoLower.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains("statusBtn")) toggleStatus(id);
  if (e.target.classList.contains("removeTodo")) deleteTodo(id);
});

async function fetchTodos() {
  try {
    const response = await fetch(API_URL);
    const todos = await response.json();
    renderTodos(todos);
  } catch (error) {
    console.error("Err:", error);
  }
}

async function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, done: false }),
    });
    todoInput.value = "";
    fetchTodos();
  } catch (error) {
    console.error("Err:", error);
  }
}

async function deleteTodo(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTodos();
  } catch (error) {
    console.error("Err:", error);
  }
}

async function toggleStatus(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "PATCH" });
    fetchTodos();
  } catch (error) {
    console.error("Err:", error);
  }
}

function renderTodos(todos) {
  todoLower.innerHTML = todos
    .map(
      (todo) => `
    <div class="todoElem">
      <div class="todoElemChild">
        <div class="todoElemUp"><span>Text:</span></div>
        <div class="todoElemDown">${todo.text}</div>
      </div>
      <div class="todoElemChild">
        <div class="todoElemUp"><span>Done:</span></div>
        <div class="todoElemDown">${todo.done}</div>
      </div>
      <div class="todoElemChild">
        <input class="statusBtn" type="button" value="Status" data-id="${todo.id}">
        <input class="removeTodo" type="button" value="Delete" data-id="${todo.id}">
      </div>
    </div>
  `
    )
    .join("");
}