import { Router } from "express";
import prisma from "../lib/prisma";
import { authMiddleware, requireRole } from "../middleware/auth";

const router = Router();
router.use(authMiddleware);

router.get("/", async (req, res) => {
  try {
    const user = req.user!;

    if (user.role === "ADMIN") {
      res.json(await prisma.subject.findMany({ orderBy: { id: "asc" } }));
      return;
    }

    if (user.role === "TEACHER" && user.teacherName) {
      res.json(await prisma.subject.findMany({
        where: { teacher: user.teacherName },
        orderBy: { id: "asc" },
      }));
      return;
    }

    res.status(403).json({ error: "Access denied" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch subjects" });
  }
});

router.post("/", requireRole("ADMIN"), async (req, res) => {
  try {
    const { name, teacher, className } = req.body;
    if (!name || !teacher || !className) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }
    const subject = await prisma.subject.create({ data: { name, teacher, className } });
    res.status(201).json(subject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create subject" });
  }
});

router.put("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, teacher, className } = req.body;
    const subject = await prisma.subject.update({
      where: { id },
      data: { name, teacher, className },
    });
    res.json(subject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update subject" });
  }
});

router.delete("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.subject.delete({ where: { id } });
    res.json({ message: "Subject deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete subject" });
  }
});

export default router;
