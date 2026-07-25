const Database = require("better-sqlite3");

const db = new Database("tasks.db");

db.prepare(
  `
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER NOT NULL
)
`
).run();

const count = db.prepare("SELECT COUNT(*) AS total FROM tasks").get();

if (count.total === 0) {
  const insert = db.prepare("INSERT INTO tasks (title, done) VALUES (?, ?)");

  insert.run("Do Gym", 0);
  insert.run("Study Express", 1);
  insert.run("Eat Dinner", 0);
}

module.exports = db;
