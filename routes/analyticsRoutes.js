const express = require("express");
const router = express.Router();
const analyticsController = require("../controllers/analyticsController");

router.get("/students-per-class", analyticsController.getStudentsPerClass);
router.get("/subjects-per-class", analyticsController.getSubjectsPerClass);
router.get("/teacher-subject-count", analyticsController.getTeacherSubjectCount);
router.get("/overall-stats", analyticsController.getOverallStats);

module.exports = router;
