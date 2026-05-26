const router = require("express").Router();
const {
  getTodos,
  getTodo,
  addTodo,
  deleteTodo,
  changeStatusInTodo,
} = require("../controllers/todosController");

router.get("/", getTodos);
router.get("/:id", getTodo);
router.post("/", addTodo);
router.delete("/:id", deleteTodo);
router.patch("/:id", changeStatusInTodo);

module.exports = router;
