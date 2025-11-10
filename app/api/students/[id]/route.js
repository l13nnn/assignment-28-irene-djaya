import { loadStudents, saveStudents } from '../data';

export async function PUT(req, { params }) {
  const { id } = await params;
  const studentId = parseInt(id);
  const students = loadStudents();
  const index = students.findIndex(s => s.id === studentId);
  if (index === -1) return Response.json({ error: 'Not found' }, { status: 404 });

  const body = await req.json();
  students[index] = { id: studentId, name: body.name, age: parseInt(body.age) };
  saveStudents(students);
  return Response.json(students[index]);
}

export async function DELETE(_, { params }) {
  const { id } = await params;
  const studentId = parseInt(id);
  const students = loadStudents();
  const index = students.findIndex(s => s.id === studentId);
  if (index === -1) return Response.json({ error: 'Not found' }, { status: 404 });

  students[index].deleted = true;
  saveStudents(students);
  return Response.json(students[index]);
}