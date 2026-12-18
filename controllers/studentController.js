
const db = require("../config/db");

// 1. Register a new student
exports.createStudent = (req, res) => {
    const {
        name,
        email,
        rollNumber,
        phone,
        gender,
        department,
        year,
        dob,
        address,
        status
    } = req.body;

    if (!name || !email || !rollNumber) {
        return res.status(400).json({
            message: "Name, email and roll number are required"
        });
    }

    const sql = `
        INSERT INTO students
        (name, email, course, roll_number, phone, gender,
         department, academic_year, dob, address, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        name, email, department || null, rollNumber,
        phone || null, gender || null, department || null,
        year || null, dob || null, address || null,
        status || "Active"
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.code === "ER_DUP_ENTRY"
                    ? "Email or roll number already exists"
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
    const sql = `
        SELECT
            id, name, email, age, course,
            roll_number AS rollNumber,
            phone, gender,
            COALESCE(department, course) AS department,
            academic_year AS year,
            dob, address, status,
            created_at AS createdAt
        FROM students
        ORDER BY id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.status(200).json(results);
    });
};

// 3. Get student by ID
exports.getStudentById = (req, res) => {
    const { id } = req.params;

    const sql = `
        SELECT
            id, name, email, age, course,
            roll_number AS rollNumber,
            phone, gender,
            COALESCE(department, course) AS department,
            academic_year AS year,
            dob, address, status,
            created_at AS createdAt
        FROM students
        WHERE id = ?
    `;

    db.query(sql, [id], (err, results) => {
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

    const {
        name,
        email,
        rollNumber,
        phone,
        gender,
        department,
        year,
        dob,
        address,
        status
    } = req.body;

    if (!name || !email || !rollNumber) {
        return res.status(400).json({
            message: "Name, email and roll number are required"
        });
    }

    const sql = `
        UPDATE students SET
            name = ?,
            email = ?,
            course = ?,
            roll_number = ?,
            phone = ?,
            gender = ?,
            department = ?,
            academic_year = ?,
            dob = ?,
            address = ?,
            status = ?
        WHERE id = ?
    `;

    const values = [
        name, email, department || null, rollNumber,
        phone || null, gender || null, department || null,
        year || null, dob || null, address || null,
        status || "Active", id
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.code === "ER_DUP_ENTRY"
                    ? "Email or roll number already exists"
                    : err.message
            });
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

    db.query(
        "DELETE FROM students WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.status(200).json({
                message: "Student deleted successfully"
            });
        }
    );
};
