import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function calcGrade(score: number): string {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

async function main() {
  console.log("🌱 Seeding BulshoSchool database...");

  await prisma.exam.deleteMany();
  await prisma.user.deleteMany();
  await prisma.class.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.student.deleteMany();
  await prisma.teacher.deleteMany();

  const password = await bcrypt.hash("1234", 10);

  const teachers = await Promise.all([
    prisma.teacher.create({ data: { name: "Mohamed Ali", subject: "Mathematics", gender: "Male", phone: "063111111", periods: 40, ratePerPeriod: 15 } }),
    prisma.teacher.create({ data: { name: "Aisha Ahmed", subject: "English", gender: "Female", phone: "063222222", periods: 35, ratePerPeriod: 15 } }),
    prisma.teacher.create({ data: { name: "Hodan Hassan", subject: "Science", gender: "Female", phone: "063333333", periods: 30, ratePerPeriod: 18 } }),
    prisma.teacher.create({ data: { name: "Omar Jama", subject: "Somali", gender: "Male", phone: "063444444", periods: 28, ratePerPeriod: 15 } }),
    prisma.teacher.create({ data: { name: "Fadumo Abdi", subject: "History", gender: "Female", phone: "063555555", periods: 25, ratePerPeriod: 16 } }),
  ]);

  const [teacherMohamed, teacherAisha, teacherHodan, teacherOmar, teacherFadumo] = teachers;

  const students = await Promise.all([
    prisma.student.create({ data: { name: "Ahmed Mohamed", class: "Grade 1", gender: "Male", phone: "061100001" } }),
    prisma.student.create({ data: { name: "Aamina Cali", class: "Grade 1", gender: "Female", phone: "061100002" } }),
    prisma.student.create({ data: { name: "Xasan Cumar", class: "Grade 2", gender: "Male", phone: "061100003" } }),
    prisma.student.create({ data: { name: "Sahra Yusuf", class: "Grade 2", gender: "Female", phone: "061100004" } }),
    prisma.student.create({ data: { name: "Ibrahim Ali", class: "Grade 3", gender: "Male", phone: "061100005" } }),
    prisma.student.create({ data: { name: "Maryan Abdi", class: "Grade 3", gender: "Female", phone: "061100006" } }),
    prisma.student.create({ data: { name: "Abdiqadir Noor", class: "Grade 4", gender: "Male", phone: "061100007" } }),
    prisma.student.create({ data: { name: "Khadija Hassan", class: "Grade 4", gender: "Female", phone: "061100008" } }),
    prisma.student.create({ data: { name: "Yusuf Ahmed", class: "Grade 5", gender: "Male", phone: "061100009" } }),
    prisma.student.create({ data: { name: "Halima Omar", class: "Grade 5", gender: "Female", phone: "061100010" } }),
  ]);

  const [studentAhmed, studentAamina, studentXasan, studentSahra, studentIbrahim,
    studentMaryan, studentAbdiqadir, studentKhadija, studentYusuf, studentHalima] = students;

  await prisma.subject.createMany({
    data: [
      { name: "Mathematics", teacher: "Mohamed Ali", className: "Grade 1" },
      { name: "English", teacher: "Aisha Ahmed", className: "Grade 1" },
      { name: "Science", teacher: "Hodan Hassan", className: "Grade 2" },
      { name: "Somali", teacher: "Omar Jama", className: "Grade 2" },
      { name: "History", teacher: "Fadumo Abdi", className: "Grade 3" },
      { name: "Mathematics", teacher: "Mohamed Ali", className: "Grade 4" },
      { name: "English", teacher: "Aisha Ahmed", className: "Grade 5" },
      { name: "Science", teacher: "Hodan Hassan", className: "Grade 3" },
      { name: "Somali", teacher: "Omar Jama", className: "Grade 4" },
      { name: "History", teacher: "Fadumo Abdi", className: "Grade 5" },
    ],
  });

  await prisma.class.createMany({
    data: [
      { name: "Grade 1", studentName: "Ahmed Mohamed", teacherName: "Mohamed Ali" },
      { name: "Grade 1", studentName: "Aamina Cali", teacherName: "Aisha Ahmed" },
      { name: "Grade 2", studentName: "Xasan Cumar", teacherName: "Hodan Hassan" },
      { name: "Grade 2", studentName: "Sahra Yusuf", teacherName: "Omar Jama" },
      { name: "Grade 3", studentName: "Ibrahim Ali", teacherName: "Fadumo Abdi" },
      { name: "Grade 3", studentName: "Maryan Abdi", teacherName: "Mohamed Ali" },
      { name: "Grade 4", studentName: "Abdiqadir Noor", teacherName: "Aisha Ahmed" },
      { name: "Grade 4", studentName: "Khadija Hassan", teacherName: "Mohamed Ali" },
      { name: "Grade 5", studentName: "Yusuf Ahmed", teacherName: "Hodan Hassan" },
      { name: "Grade 5", studentName: "Halima Omar", teacherName: "Omar Jama" },
    ],
  });

  const examData = [
    { studentId: studentAhmed.id, subject: "Mathematics", score: 88 },
    { studentId: studentAhmed.id, subject: "English", score: 92 },
    { studentId: studentAamina.id, subject: "Mathematics", score: 76 },
    { studentId: studentAamina.id, subject: "English", score: 85 },
    { studentId: studentXasan.id, subject: "Science", score: 78 },
    { studentId: studentXasan.id, subject: "Somali", score: 91 },
    { studentId: studentSahra.id, subject: "Science", score: 82 },
    { studentId: studentSahra.id, subject: "Somali", score: 74 },
    { studentId: studentIbrahim.id, subject: "History", score: 82 },
    { studentId: studentIbrahim.id, subject: "Science", score: 69 },
    { studentId: studentMaryan.id, subject: "Mathematics", score: 95 },
    { studentId: studentMaryan.id, subject: "History", score: 88 },
    { studentId: studentAbdiqadir.id, subject: "Mathematics", score: 71 },
    { studentId: studentAbdiqadir.id, subject: "English", score: 67 },
    { studentId: studentKhadija.id, subject: "Mathematics", score: 90 },
    { studentId: studentKhadija.id, subject: "Somali", score: 86 },
    { studentId: studentYusuf.id, subject: "Science", score: 93 },
    { studentId: studentYusuf.id, subject: "English", score: 79 },
    { studentId: studentHalima.id, subject: "History", score: 58 },
    { studentId: studentHalima.id, subject: "Somali", score: 72 },
  ];

  await prisma.exam.createMany({
    data: examData.map((e) => ({ ...e, grade: calcGrade(e.score) })),
  });

  await prisma.user.createMany({
    data: [
      { username: "admin", password, name: "System Admin", role: "ADMIN" },
      { username: "mohamed", password, name: "Mohamed Ali", role: "TEACHER", teacherId: teacherMohamed.id },
      { username: "aisha", password, name: "Aisha Ahmed", role: "TEACHER", teacherId: teacherAisha.id },
      { username: "hodan", password, name: "Hodan Hassan", role: "TEACHER", teacherId: teacherHodan.id },
      { username: "omar", password, name: "Omar Jama", role: "TEACHER", teacherId: teacherOmar.id },
      { username: "fadumo", password, name: "Fadumo Abdi", role: "TEACHER", teacherId: teacherFadumo.id },
      { username: "ahmed", password, name: "Ahmed Mohamed", role: "STUDENT", studentId: studentAhmed.id },
      { username: "aamina", password, name: "Aamina Cali", role: "STUDENT", studentId: studentAamina.id },
      { username: "xasan", password, name: "Xasan Cumar", role: "STUDENT", studentId: studentXasan.id },
      { username: "sahra", password, name: "Sahra Yusuf", role: "STUDENT", studentId: studentSahra.id },
      { username: "ibrahim", password, name: "Ibrahim Ali", role: "STUDENT", studentId: studentIbrahim.id },
      { username: "maryan", password, name: "Maryan Abdi", role: "STUDENT", studentId: studentMaryan.id },
      { username: "abdiqadir", password, name: "Abdiqadir Noor", role: "STUDENT", studentId: studentAbdiqadir.id },
      { username: "khadija", password, name: "Khadija Hassan", role: "STUDENT", studentId: studentKhadija.id },
      { username: "yusuf", password, name: "Yusuf Ahmed", role: "STUDENT", studentId: studentYusuf.id },
      { username: "halima", password, name: "Halima Omar", role: "STUDENT", studentId: studentHalima.id },
    ],
  });

  console.log("✅ Seed complete!");
  console.log("\n📊 Admin Dashboard will show:");
  console.log("  10 Students | 5 Teachers | 10 Classes | 10 Subjects | 20 Exams");
  console.log("\n📋 Login (password: 1234):");
  console.log("  Admin:   admin");
  console.log("  Teacher: mohamed | aisha | hodan | omar | fadumo");
  console.log("  Student: ahmed | aamina | xasan | sahra | ibrahim | maryan | yusuf | halima");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
