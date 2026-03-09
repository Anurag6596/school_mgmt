const db = require("../config/db");

exports.getSubjects = (req, res) => {
  db.query("SELECT * FROM subjects", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

exports.addSubject = (req, res) => {
  const { subject_name, class_id } = req.body;

  db.query(
    "INSERT INTO subjects (subject_name, class_id) VALUES (?, ?)",
    [subject_name, class_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Subject added", id: result.insertId });
    }
  );
};

exports.updateSubject = (req, res) => {
  const id = req.params.id;
  const { subject_name, class_id } = req.body;

  db.query(
    "UPDATE subjects SET subject_name=?, class_id=? WHERE id=?",
    [subject_name, class_id, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Subject not found" });
      }
      res.json({ message: "Subject updated" });
    }
  );
};

exports.deleteSubject = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM subjects WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Subject not found" });
    }
    res.json({ message: "Subject deleted" });
  });
};
