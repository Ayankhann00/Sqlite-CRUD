const express = require("express");
require("./db");

const taskRoutes = require("./routes/task-routes");

const app = express();

app.get("/hello", (req, res) => {
  res.send("Hello!");
});

app.use(express.json());

app.use("/tasks", taskRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
