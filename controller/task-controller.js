const db = require("../db");

const getTasks = (req, res) => {
  const tasks = db.prepare("SELECT * FROM tasks").all();

  res.json({ tasks });
};

const getTaskById = (req, res) => {
  const taskId = req.params.id;

  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(taskId);

  if (!task) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  res.json({ task });
};

const createTask = (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      error: "Title is required",
    });
  }

  const result = db
    .prepare("INSERT INTO tasks (title, done) VALUES (?, ?)")
    .run(title, 0);

  const newTask = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json({
    task: newTask,
  });
};
const updateTask = (req, res) => {
  const taskId = req.params.id;
  const { title, done } = req.body;

  const existingTask = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(taskId);

  if (!existingTask) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  db.prepare("UPDATE tasks SET title = ?, done = ? WHERE id = ?").run(
    title,
    done ? 1 : 0,
    taskId
  );

  const updatedTask = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(taskId);

  res.json({ task: updatedTask });
};
const deleteTask = (req, res) => {
  const taskId = req.params.id;

  const existingTask = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(taskId);

  if (!existingTask) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  db.prepare("DELETE FROM tasks WHERE id = ?").run(taskId);

  res.json({
    message: "Task deleted successfully",
  });
};
module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
