const express=require("express");
const cors=require("cors");
require("dotenv").config();

const studentRoutes=require("./routes/studentRoutes");
const teacherRoutes=require("./routes/teacherRoutes");
const classRoutes=require("./routes/classRoutes");
const subjectRoutes=require("./routes/subjectRoutes");
const assignSubjectRoutes=require("./routes/assignSubjectRoutes");
const analyticsRoutes=require("./routes/analyticsRoutes");

const app=express();

app.use(express.json());
app.use(cors());

app.use("/students",studentRoutes);
app.use("/teachers",teacherRoutes);
app.use("/classes",classRoutes);
app.use("/subjects",subjectRoutes);
app.use("/assign-subject",assignSubjectRoutes);
app.use("/teacher-subjects",assignSubjectRoutes);
app.use("/analytics",analyticsRoutes);

app.listen(process.env.PORT,()=>{
console.log("Server running");
});