const express = require("express");
const cors = require("cors");
const { sql, config } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Dashboard
app.get("/api/dashboard", (req, res) => {
  res.json({
    students: 250,
    teachers: 15,
    classes: 10,
    subjects: 20
  });
});

// Students
app.get("/api/students", async (req, res) => {
  try {
    await sql.connect(config);

    const result = await sql.query(
      "SELECT * FROM Students"
    );

    res.json(result.recordset);
  } catch (err) {
    console.log(err);
    res.status(500).send(err.message);
  }
});


app.post("/api/students", async (req, res) => {
  try {
    const { name } = req.body;

    await sql.connect(config);

    await sql.query`
      INSERT INTO Students (Name)
      VALUES (${name})
    `;

    res.json({ message: "Student saved" });
  } catch (err) {
    console.log(err);
    res.status(500).send(err.message);
  }
});

// Teachers
app.get("/api/teachers", async (req, res) => {
  
  res.json([
    { id: 1, name: "Ahmed" },
    { id: 2, name: "Hodan" }
  ]);
});

// Subjects
app.get("/api/subjects", (req, res) => {
  res.json([
    { id: 1, name: "Math" },
    { id: 2, name: "English" }
  ]);
});

// Classes
app.get("/api/classes", (req, res) => {
  res.json([
    { id: 1, name: "Grade 1" },
    { id: 2, name: "Grade 2" }
  ]);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});