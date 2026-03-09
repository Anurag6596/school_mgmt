const db = require("../config/db");

exports.assignSubject = (req, res) => {
  const { teacher_id, subject_id } = req.body;

  // Check if the assignment already exists
  db.query(
    "SELECT * FROM teacher_subjects WHERE teacher_id=? AND subject_id=?",
    [teacher_id, subject_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      
      if (result.length > 0) {
        return res.status(400).json({ message: "Subject already assigned to this teacher" });
      }

      // Insert the new assignment
      db.query(
        "INSERT INTO teacher_subjects (teacher_id, subject_id) VALUES (?, ?)",
        [teacher_id, subject_id],
        (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ message: "Subject assigned successfully", id: result.insertId });
        }
      );
    }
  );
};

exports.getAssignments = (req, res) => {
  const query = `
    SELECT 
      ts.id,
      ts.teacher_id,
      t.name AS teacher_name,
      ts.subject_id,
      s.subject_name
    FROM teacher_subjects ts
    JOIN teachers t ON ts.teacher_id = t.id
    JOIN subjects s ON ts.subject_id = s.id
  `;

  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

exports.removeAssignment = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM teacher_subjects WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Assignment not found" });
    }
    res.json({ message: "Assignment removed successfully" });
  });
};
