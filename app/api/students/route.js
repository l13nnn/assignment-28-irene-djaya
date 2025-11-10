import { loadStudents, saveStudents } from './data';

export async function GET() {
  const students = loadStudents().filter(s => !s.deleted);
  return Response.json(students);
}

export async function POST(req) {
  const students = loadStudents();
  const body = await req.json();
  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name: body.name,
    age: parseInt(body.age),
  };
  students.push(newStudent);
  saveStudents(students);
  return Response.json(newStudent, { status: 201 });
}