const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

/* MySQL Connection */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "archana@2004",   
  database: "customerdb",
});

db.connect((err) => {
  if (err) {
    console.log("DB Error", err);
  } else {
    console.log("MySQL Connected");
  }
});


// Insert Customer
app.post("/add", (req, res) => {
  const { name, phone, city, salary, dob } = req.body;

  const sql = "INSERT INTO customers (name, phone, city, salary, dob) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, phone, city, salary, dob], (err, result) => {
    if (err) return res.send(err);
    res.send("Customer Added");
  });
});


// Get Customers (with city filter)
app.get("/customers", (req, res) => {
  const city = req.query.city;

  let sql = "SELECT * FROM customers";

//   fillter add
  if (city) {
    sql += " WHERE city LIKE ?";
    db.query(sql, [`%${city}%`], (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    });
  } else {
    db.query(sql, (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
