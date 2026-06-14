import { Router } from "express";
import bcrypt from "bcryptjs";
import prisma from "../lib/prisma";
import { signToken } from "../middleware/auth";

const router = Router();

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({ error: "Username and password are required" });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { username },
      include: { teacher: true, student: true },
    });

    if (!user) {
      res.status(401).json({ error: "Invalid username or password" });
      return;
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      res.status(401).json({ error: "Invalid username or password" });
      return;
    }

    const payload = {
      userId: user.id,
      username: user.username,
      name: user.name,
      role: user.role as "ADMIN" | "TEACHER" | "STUDENT",
      teacherId: user.teacherId ?? undefined,
      studentId: user.studentId ?? undefined,
      teacherName: user.teacher?.name,
    };

    res.json({ token: signToken(payload), user: payload });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Login failed" });
  }
});

export default router;
