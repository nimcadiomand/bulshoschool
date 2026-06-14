import { Router } from "express";
import prisma from "../lib/prisma";
import { authMiddleware } from "../middleware/auth";

const router = Router();
router.use(authMiddleware);

router.get("/", async (req, res) => {
  try {
    const user = req.user!;

    if (user.role === "ADMIN") {
      const [students, teachers, classes, subjects, exams, users] = await Promise.all([
        prisma.student.count(),
        prisma.teacher.count(),
        prisma.class.count(),
        prisma.subject.count(),
        prisma.exam.findMany({ include: { student: { select: { name: true, class: true } } } }),
        prisma.user.count(),
      ]);

      const avgScore = exams.length
        ? Math.round(exams.reduce((s, e) => s + e.score, 0) / exams.length)
        : 0;
      const passCount = exams.filter((e) => e.score >= 60).length;
      const passRate = exams.length ? Math.round((passCount / exams.length) * 100) : 0;

      const gradeBreakdown = ["A", "B", "C", "D", "F"].map((grade) => ({
        grade,
        count: exams.filter((e) => e.grade === grade).length,
      }));

      const studentsByClass = await prisma.student.groupBy({
        by: ["class"],
        _count: { class: true },
        orderBy: { class: "asc" },
      });

      const recentExams = exams
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, 5)
        .map((e) => ({
          studentName: e.student.name,
          studentClass: e.student.class,
          subject: e.subject,
          score: e.score,
          grade: e.grade,
        }));

      res.json({
        role: "ADMIN",
        students,
        teachers,
        classes,
        subjects,
        exams: exams.length,
        users,
        avgScore,
        passRate,
        gradeBreakdown,
        studentsByClass: studentsByClass.map((g) => ({
          class: g.class,
          count: g._count.class,
        })),
        recentExams,
      });
      return;
    }

    if (user.role === "TEACHER" && user.teacherName) {
      const teacherName = user.teacherName;
      const [subjects, classes, classRecords] = await Promise.all([
        prisma.subject.count({ where: { teacher: teacherName } }),
        prisma.class.count({ where: { teacherName } }),
        prisma.class.findMany({ where: { teacherName }, select: { studentName: true } }),
      ]);
      const studentNames = classRecords.map((c) => c.studentName);
      const students = await prisma.student.count({
        where: { name: { in: studentNames } },
      });
      res.json({ students, teachers: 1, classes, subjects, role: "TEACHER", teacherName });
      return;
    }

    if (user.role === "STUDENT" && user.studentId) {
      const student = await prisma.student.findUnique({ where: { id: user.studentId } });
      const exams = await prisma.exam.findMany({ where: { studentId: user.studentId } });
      const avgScore = exams.length
        ? Math.round(exams.reduce((s, e) => s + e.score, 0) / exams.length)
        : 0;
      res.json({
        role: "STUDENT",
        studentName: student?.name,
        studentClass: student?.class,
        examCount: exams.length,
        avgScore,
        students: 1,
        teachers: 0,
        classes: 1,
        subjects: exams.length,
      });
      return;
    }

    res.status(403).json({ error: "Access denied" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load dashboard stats" });
  }
});

export default router;
