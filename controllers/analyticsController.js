const db = require("../config/db");

exports.getStudentsPerClass = (req, res) => {
  const query = `
    SELECT 
      c.id,
      CONCAT(c.class_name, ' ', c.section) AS class,
      COUNT(s.id) AS student_count
    FROM classes c
    LEFT JOIN students s ON c.id = s.class_id
    GROUP BY c.id, c.class_name, c.section
    ORDER BY c.class_name, c.section
  `;

  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

exports.getSubjectsPerClass = (req, res) => {
  const query = `
    SELECT 
      c.id,
      CONCAT(c.class_name, ' ', c.section) AS class,
      COUNT(s.id) AS subject_count
    FROM classes c
    LEFT JOIN subjects s ON c.id = s.class_id
    GROUP BY c.id, c.class_name, c.section
    ORDER BY c.class_name, c.section
  `;

  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

exports.getTeacherSubjectCount = (req, res) => {
  const query = `
    SELECT 
      t.id,
      t.name AS teacher,
      t.email,
      COUNT(ts.subject_id) AS subject_count
    FROM teachers t
    LEFT JOIN teacher_subjects ts ON t.id = ts.teacher_id
    GROUP BY t.id, t.name, t.email
    ORDER BY subject_count DESC
  `;

  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
};

exports.getOverallStats = (req, res) => {
  const queries = [
    "SELECT COUNT(*) AS total_students FROM students",
    "SELECT COUNT(*) AS total_teachers FROM teachers",
    "SELECT COUNT(*) AS total_classes FROM classes",
    "SELECT COUNT(*) AS total_subjects FROM subjects"
  ];

  Promise.all(queries.map(query => {
    return new Promise((resolve, reject) => {
      db.query(query, (err, result) => {
        if (err) reject(err);
        else resolve(result[0]);
      });
    });
  }))
  .then(results => {
    res.json({
      total_students: results[0].total_students,
      total_teachers: results[1].total_teachers,
      total_classes: results[2].total_classes,
      total_subjects: results[3].total_subjects
    });
  })
  .catch(err => {
    res.status(500).json({ error: err.message });
  });
};
