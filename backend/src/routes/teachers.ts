import { Router } from "express";
import prisma from "../lib/prisma";
import { authMiddleware, requireRole } from "../middleware/auth";

const router = Router();
router.use(authMiddleware);

router.get("/", requireRole("ADMIN"), async (_req, res) => {
  try {
    const teachers = await prisma.teacher.findMany({ orderBy: { id: "asc" } });
    res.json(teachers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch teachers" });
  }
});

router.post("/", requireRole("ADMIN"), async (req, res) => {
  try {
    const { name, subject, gender, phone, periods, ratePerPeriod } = req.body;
    if (!name || !subject || !gender || !phone) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }
    const teacher = await prisma.teacher.create({
      data: { name, subject, gender, phone, periods: Number(periods) || 0, ratePerPeriod: Number(ratePerPeriod) || 15 },
    });
    res.status(201).json(teacher);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create teacher" });
  }
});

router.put("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, subject, gender, phone, periods, ratePerPeriod } = req.body;
    const teacher = await prisma.teacher.update({
      where: { id },
      data: { name, subject, gender, phone, periods: Number(periods), ratePerPeriod: Number(ratePerPeriod) },
    });
    res.json(teacher);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update teacher" });
  }
});

router.delete("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.teacher.delete({ where: { id } });
    res.json({ message: "Teacher deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete teacher" });
  }
});

export default router;
