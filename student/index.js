import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import "dotenv/config";

const app = express();

app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filepath = path.join(__dirname, "data.json");
const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));


// Helper function to save data
const saveData = () => {
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
};

// Students Endpoints

// GET /students
app.get("/students", (req, res) => {
  res.json({
    status: "success",
    data: data.students,
  });
});

// POST /students
app.post("/students", (req, res) => {
  const newStudent = req.body;

  // Generate a new ID based on the highest existing ID + 1
  const maxId = data.students.reduce((max, student) => Math.max(max, student.id), 0);
  newStudent.id = maxId + 1;

  data.students.push(newStudent);
  saveData();

  res.json({
    status: "success",
    data: newStudent,
  });
});

// Instructors Endpoints

// GET /instructors
app.get("/instructors", (req, res) => {
  res.json({
    status: "success",
    data: data.instructors,
  });
});

// POST /instructors
app.post("/instructors", (req, res) => {
  const newInstructor = req.body;

  // Generate a new ID
  const maxId = data.instructors.reduce((max, instructor) => Math.max(max, instructor.id), 0);
  newInstructor.id = maxId + 1;

  data.instructors.push(newInstructor);
  saveData();

  res.json({
    status: "success",
    data: newInstructor,
  });
});

// Enrollments Endpoints

// GET /enrollments
app.get("/enrollments", (req, res) => {
  res.json({
    status: "success",
    data: data.enrollments,
  });
});

// POST /enrollments
app.post("/enrollments", (req, res) => {
  const newEnrollment = req.body;

  // Generate a new ID
  const maxId = data.enrollments.reduce((max, enrollment) => Math.max(max, enrollment.id), 0);
  newEnrollment.id = maxId + 1;

  data.enrollments.push(newEnrollment);
  saveData();

  res.json({
    status: "success",
    data: newEnrollment,
  });
});

// Courses Endpoints

// GET /courses
app.get("/courses", (req, res) => {
  res.json({
    status: "success",
    data: data.courses,
  });
});

// POST /courses
app.post("/courses", (req, res) => {
  const newCourse = req.body;

  // Generate a new ID
  const maxId = data.courses.reduce((max, course) => Math.max(max, course.id), 0);
  newCourse.id = maxId + 1;

  data.courses.push(newCourse);
  saveData();

  res.json({
    status: "success",
    data: newCourse,
  });
});

// Assignments Endpoints

// GET /assignments
app.get("/assignments", (req, res) => {
  res.json({
    status: "success",
    data: data.assignments,
  });
});

// POST /assignments
app.post("/assignments", (req, res) => {
  const newAssignment = req.body;

  // Generate a new ID
  const maxId = data.assignments.reduce((max, assignment) => Math.max(max, assignment.id), 0);
  newAssignment.id = maxId + 1;

  data.assignments.push(newAssignment);
  saveData();

  res.json({
    status: "success",
    data: newAssignment,
  });
});

// Grades Endpoints

// GET /grades
app.get("/grades", (req, res) => {
  res.json({
    status: "success",
    data: data.grades,
  });
});

// POST /grades
app.post("/grades", (req, res) => {
  const newGrade = req.body;

  // Generate a new ID
  const maxId = data.grades.reduce((max, grade) => Math.max(max, grade.id), 0);
  newGrade.id = maxId + 1;

  data.grades.push(newGrade);
  saveData();

  res.json({
    status: "success",
    data: newGrade,
  });
});


//Setting up the server.
//Setting up the server.
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
