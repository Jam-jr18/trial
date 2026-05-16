const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware to parse incoming request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// In-memory array acting as our temporary database
// In-memory array acting as our temporary database
let students = [
    { id: 1, name: "Jamaica Rose", course: "BSIT", email: "jamaica@example.com", status: "Active" },
    { id: 2, name: "Alex Mercer", course: "BSCS", email: "alex@example.com", status: "Pending" }
];

// --- CRUD API ROUTES ---

// 1. READ ALL - Get all students
app.get('/api/students', (req, res) => {
    res.json(students);
});

// 2. CREATE - Add a new student
app.post('/api/students', (req, res) => {
    const { name, course, email } = req.body;
    
    if (!name || !course || !email) {
        return res.status(400).json({ message: "All fields are required." });
    }

    const newStudent = {
        id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name,
        course,
        email
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// 3. UPDATE - Modify an existing student's data
app.put('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const { name, course, email } = req.body;

    const studentIndex = students.findIndex(s => s.id === studentId);

    if (studentIndex === -1) {
        return res.status(404).json({ message: "Student not found." });
    }

    students[studentIndex] = { id: studentId, name, course, email };
    res.json(students[studentIndex]);
});

// 4. DELETE - Remove a student record
app.delete('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const initialLength = students.length;
    
    students = students.filter(s => s.id !== studentId);

    if (students.length === initialLength) {
        return res.status(404).json({ message: "Student not found." });
    }

    res.json({ message: `Student with ID ${studentId} deleted successfully.` });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running smoothly at http://localhost:${PORT}`);
});