const { v4: uuidv4 } = require("uuid");
const fs = require("fs");

// ── creates file
const loadTodos = () => {
  if (!fs.existsSync("todos.json")) return [];
  return JSON.parse(fs.readFileSync("todos.json", "utf8"));
};

const saveTodos = () => {
  fs.writeFileSync("todos.json", JSON.stringify(todos, null, 2));
};

// load for start
let todos = loadTodos();

const getTodos = (req, res) => {
  return res.status(200).json(todos);
};

const getTodo = (req, res) => {
  const { id } = req.params;
  const elemToGet = todos.find((elem) => elem.id == id);

  if (!elemToGet) {
    return res.status(404).json({ error: "Element not found" });
  }

  return res.status(200).json(elemToGet);
};

const addTodo = (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  const newTodo = {
    id: uuidv4(),
    text,
    done: false,
  };

  todos.push(newTodo);

  saveTodos();

  return res.status(201).json(newTodo);
};

const deleteTodo = (req, res) => {
  const { id } = req.params;

  const idForTodo = todos.findIndex((elem) => elem.id == id);

  if (idForTodo === -1) {
    return res.status(404).json({ error: "Element not found" });
  }

  todos.splice(idForTodo, 1);

  saveTodos();

  return res.sendStatus(204);
};

const changeStatusInTodo = (req, res) => {
  const { id } = req.params;

  const todoToChange = todos.find((elem) => elem.id == id);

  if (!todoToChange) {
    return res.status(404).json({ error: "Element not found" });
  }

  todoToChange.done = !todoToChange.done;

  saveTodos();

  return res.status(200).json(todoToChange);
};

module.exports = { getTodos, getTodo, addTodo, deleteTodo, changeStatusInTodo };
