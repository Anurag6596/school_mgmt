const db = require("../config/db");

exports.getTeachers = (req, res) => {
  const query = `
SELECT 
t.id,
t.name AS teacher,
t.email,
s.subject_name
FROM teachers t
LEFT JOIN teacher_subjects ts
ON t.id = ts.teacher_id
LEFT JOIN subjects s
ON ts.subject_id = s.id
`;

  db.query(query, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
};

exports.addTeacher = (req, res) => {
  const { name, email } = req.body;

  db.query(
    "INSERT INTO teachers (name,email) VALUES (?,?)",
    [name, email],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Teacher added", id: result.insertId });
    }
  );
};

exports.updateTeacher = (req, res) => {
  const id = req.params.id;
  const { name, email } = req.body;

  db.query(
    "UPDATE teachers SET name=?, email=? WHERE id=?",
    [name, email, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Teacher not found" });
      }
      res.json({ message: "Teacher updated" });
    }
  );
};

exports.deleteTeacher = (req, res) => {
  const id = req.params.id;

  // First delete related records from teacher_subjects
  db.query("DELETE FROM teacher_subjects WHERE teacher_id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });

    // Then delete the teacher
    db.query("DELETE FROM teachers WHERE id=?", [id], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Teacher not found" });
      }
      res.json({ message: "Teacher deleted successfully" });
    });
  });
};
