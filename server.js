const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static("public"));

const db = new sqlite3.Database("./database.db");

db.run(
  "CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT)"
);

app.post("/students", (req, res) => {
  const { name, email } = req.body;

  db.run(
    "INSERT INTO students (name, email) VALUES (?, ?)",
    [name, email],
    function (err) {
      if (err) return res.send(err);
      res.send({ id: this.lastID });
    }
  );
});

app.get("/students", (req, res) => {
  db.all("SELECT * FROM students", (err, rows) => {
    if (err) return res.send(err);
    res.send(rows);
  });
});

app.delete("/students/:id", (req, res) => {
  db.run("DELETE FROM students WHERE id=?", [req.params.id], function (err) {
    if (err) return res.send(err);
    res.send("Deleted");
  });
});

app.listen(PORT, () => {
  console.log("Server running on port 3000");
});