const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const db = new sqlite3.Database("rank.db");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

db.run(`CREATE TABLE IF NOT EXISTS ranking (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  time INTEGER
)`);

app.post("/api/score", (req, res) => {
  const { name, time } = req.body;
  db.run("INSERT INTO ranking (name, time) VALUES (?, ?)", [name, time]);
  res.sendStatus(200);
});

app.get("/api/rank", (req, res) => {
  db.all("SELECT name, time FROM ranking ORDER BY time ASC LIMIT 10", (err, rows) => {
    res.json(rows);
  });
});

app.listen(3000, () => console.log("서버 실행: http://localhost:3000"));
