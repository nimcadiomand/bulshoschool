import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import dashboardRoutes from "./routes/dashboard";
import studentsRoutes from "./routes/students";
import teachersRoutes from "./routes/teachers";
import subjectsRoutes from "./routes/subjects";
import classesRoutes from "./routes/classes";
import examsRoutes from "./routes/exams";

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "BulshoSchool API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/students", studentsRoutes);
app.use("/api/teachers", teachersRoutes);
app.use("/api/subjects", subjectsRoutes);
app.use("/api/classes", classesRoutes);
app.use("/api/exams", examsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
