const db = require("../config/db");

exports.getClasses = (req, res) => {
  db.query("SELECT * FROM classes", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

exports.addClass = (req, res) => {
  const { class_name, section } = req.body;

  db.query(
    "INSERT INTO classes (class_name, section) VALUES (?, ?)",
    [class_name, section],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Class added", id: result.insertId });
    }
  );
};

exports.updateClass = (req, res) => {
  const id = req.params.id;
  const { class_name, section } = req.body;

  db.query(
    "UPDATE classes SET class_name=?, section=? WHERE id=?",
    [class_name, section, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Class not found" });
      }
      res.json({ message: "Class updated" });
    }
  );
};

exports.deleteClass = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM classes WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Class not found" });
    }
    res.json({ message: "Class deleted" });
  });
};

exports.getClassSubjects = (req, res) => {
  const query = `
SELECT 
CONCAT(c.class_name,c.section) AS class,
s.subject_name
FROM classes c
JOIN subjects s
ON c.id = s.class_id
`;

  db.query(query, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
};

exports.getClassStudents = (req, res) => {
  const classId = req.params.id;

  const query = `
    SELECT 
      s.id,
      s.name,
      s.gender,
      CONCAT(c.class_name, ' ', c.section) AS class
    FROM students s
    JOIN classes c ON s.class_id = c.id
    WHERE s.class_id = ?
  `;

  db.query(query, [classId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};
