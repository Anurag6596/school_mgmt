const db = require("../config/db");

exports.getStudents = (req, res) => {
  const query = `
SELECT 
s.id,
s.name,
s.gender,
s.class_id,
CONCAT(c.class_name,c.section) AS class
FROM students s
JOIN classes c
ON s.class_id = c.id
`;

  db.query(query, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
};

exports.getStudentById = (req, res) => {
  const id = req.params.id;

  const query = `
SELECT 
s.id,
s.name,
s.gender,
CONCAT(c.class_name,c.section) AS class
FROM students s
JOIN classes c
ON s.class_id=c.id
WHERE s.id=?
`;

  db.query(query, [id], (err, result) => {
    if (err) throw err;
    res.json(result);
  });
};

exports.createStudent = (req, res) => {
  const { name, gender, class_id } = req.body;

  const query = "INSERT INTO students (name, gender, class_id) VALUES (?, ?, ?)";

  db.query(query, [name, gender, class_id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({ 
      message: "Student created successfully", 
      id: result.insertId 
    });
  });
};

exports.updateStudent = (req, res) => {
  const id = req.params.id;
  const { name, gender, class_id } = req.body;

  // Build dynamic update query for only provided fields
  const updates = [];
  const values = [];

  if (name !== undefined) {
    updates.push("name=?");
    values.push(name);
  }
  if (gender !== undefined) {
    updates.push("gender=?");
    values.push(gender);
  }
  if (class_id !== undefined) {
    updates.push("class_id=?");
    values.push(class_id);
  }

  if (updates.length === 0) {
    res.status(400).json({ message: "No fields to update" });
    return;
  }

  values.push(id);
  const query = `UPDATE students SET ${updates.join(", ")} WHERE id=?`;

  db.query(query, values, (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (result.affectedRows === 0) {
      res.status(404).json({ message: "Student not found" });
      return;
    }
    res.json({ message: "Student updated successfully" });
  });
};

exports.deleteStudent = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM students WHERE id=?", [id], (err, result) => {
    if (err) throw err;
    res.json({ message: "Student deleted" });
  });
};
