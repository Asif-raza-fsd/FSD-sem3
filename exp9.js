const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Deepak Dhull", branch: "CSE" },
  { id: 2, name: "Riya Sharma", branch: "CSE-DS" },
];

// POST operation: Create a new student
app.post("/students", (req, res) => {
  const { name, branch } = req.body;

  if (!name || !branch) {
    return res.status(400).json({ message: "Name and branch are required" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    branch,
  };

  students.push(newStudent);
  res.status(201).json({
    message: "Student added successfully",
    student: newStudent,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});