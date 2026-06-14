import { Router } from "express";
import prisma from "../lib/prisma";
import { authMiddleware, requireRole } from "../middleware/auth";

const router = Router();
router.use(authMiddleware);

router.get("/", async (req, res) => {
  try {
    const user = req.user!;

    if (user.role === "ADMIN") {
      res.json(await prisma.class.findMany({ orderBy: { id: "asc" } }));
      return;
    }

    if (user.role === "TEACHER" && user.teacherName) {
      res.json(await prisma.class.findMany({
        where: { teacherName: user.teacherName },
        orderBy: { id: "asc" },
      }));
      return;
    }

    if (user.role === "STUDENT" && user.studentId) {
      const student = await prisma.student.findUnique({ where: { id: user.studentId } });
      if (!student) {
        res.json([]);
        return;
      }
      res.json(await prisma.class.findMany({
        where: { studentName: student.name },
        orderBy: { id: "asc" },
      }));
      return;
    }

    res.status(403).json({ error: "Access denied" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch classes" });
  }
});

router.post("/", requireRole("ADMIN"), async (req, res) => {
  try {
    const { name, studentName, teacherName } = req.body;
    if (!name || !studentName || !teacherName) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }
    const classRecord = await prisma.class.create({ data: { name, studentName, teacherName } });
    res.status(201).json(classRecord);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create class" });
  }
});

router.put("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, studentName, teacherName } = req.body;
    const classRecord = await prisma.class.update({
      where: { id },
      data: { name, studentName, teacherName },
    });
    res.json(classRecord);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update class" });
  }
});

router.delete("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.class.delete({ where: { id } });
    res.json({ message: "Class deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete class" });
  }
});

export default router;
