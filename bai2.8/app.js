const express = require("express");
const mysql = require("mysql2");

const app = express();

function connectDB() {
  const db = mysql.createConnection({
    host: "db",
    user: "root",
    password: "root",
    database: "mydb",
  });

  db.connect((err) => {
    if (err) {
      console.log("DB not ready, retrying...");
      setTimeout(connectDB, 2000); // retry sau 2s
    } else {
      console.log("✅ Connected to MySQL");
    }
  });
}

connectDB();

app.get("/", (req, res) => {
  res.send("Node + MySQL OK");
});

app.listen(3009, () => {
  console.log("Server running on 3009");
});