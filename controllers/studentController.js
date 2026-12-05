
const db = require("../config/db");

// 1. Register a new student
exports.createStudent = (req, res) => {
    const { name, email, age, course } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const sql = "INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, age || null, course || null], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.code === "ER_DUP_ENTRY"
                    ? "Email already exists"
                    : err.message
            });
        }

        res.status(201).json({
            message: "Student registered successfully",
            studentId: result.insertId
        });
    });
};

// 2. Get all students
exports.getAllStudents = (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.status(200).json(results);
    });
};

// 3. Get student by ID
exports.getStudentById = (req, res) => {
    const { id } = req.params;

    db.query("SELECT * FROM students WHERE id = ?", [id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(results[0]);
    });
};

// 4. Update student
exports.updateStudent = (req, res) => {
    const { id } = req.params;
    const { name, email, age, course } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const sql = "UPDATE students SET name = ?, email = ?, age = ?, course = ? WHERE id = ?";

    db.query(sql, [name, email, age || null, course || null, id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully"
        });
    });
};

// 5. Delete student
exports.deleteStudent = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM students WHERE id = ?", [id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    });
};
