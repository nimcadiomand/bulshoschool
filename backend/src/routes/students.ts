import { Router } from "express";
import prisma from "../lib/prisma";
import { authMiddleware, requireRole } from "../middleware/auth";

const router = Router();
router.use(authMiddleware);

async function getTeacherStudentNames(teacherName: string) {
  const classes = await prisma.class.findMany({
    where: { teacherName },
    select: { studentName: true },
  });
  return classes.map((c) => c.studentName);
}

router.get("/", async (req, res) => {
  try {
    const user = req.user!;

    if (user.role === "ADMIN") {
      res.json(await prisma.student.findMany({ orderBy: { id: "asc" } }));
      return;
    }

    if (user.role === "TEACHER" && user.teacherName) {
      const names = await getTeacherStudentNames(user.teacherName);
      res.json(await prisma.student.findMany({
        where: { name: { in: names } },
        orderBy: { id: "asc" },
      }));
      return;
    }

    if (user.role === "STUDENT" && user.studentId) {
      const student = await prisma.student.findUnique({ where: { id: user.studentId } });
      res.json(student ? [student] : []);
      return;
    }

    res.status(403).json({ error: "Access denied" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

router.post("/", requireRole("ADMIN"), async (req, res) => {
  try {
    const { name, class: studentClass, gender, phone } = req.body;
    if (!name || !studentClass || !gender || !phone) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }
    const student = await prisma.student.create({
      data: { name, class: studentClass, gender, phone },
    });
    res.status(201).json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create student" });
  }
});

router.put("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, class: studentClass, gender, phone } = req.body;
    const student = await prisma.student.update({
      where: { id },
      data: { name, class: studentClass, gender, phone },
    });
    res.json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update student" });
  }
});

router.delete("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.student.delete({ where: { id } });
    res.json({ message: "Student deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete student" });
  }
});

export default router;
