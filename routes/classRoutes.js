const express=require("express");

const router=express.Router();

const classController=require("../controllers/classController");

router.get("/",classController.getClasses);
router.post("/",classController.addClass);
router.put("/:id",classController.updateClass);
router.delete("/:id",classController.deleteClass);
router.get("/subjects",classController.getClassSubjects);
router.get("/:id/students",classController.getClassStudents);

module.exports=router;