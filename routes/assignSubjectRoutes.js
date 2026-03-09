const express = require("express");
const router = express.Router();
const assignSubjectController = require("../controllers/assignSubjectController");

router.post("/", assignSubjectController.assignSubject);
router.get("/", assignSubjectController.getAssignments);
router.delete("/:id", assignSubjectController.removeAssignment);

module.exports = router;
