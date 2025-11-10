let students = [
  {
    "id": 1,
    "name": "Abigail Milka Kornelius",
    "age": 17,
  },
  {
    "id": 2,
    "name": "Irene Djaya",
    "age": 16,
  }
];

function loadStudents() {
  return students;
}

function saveStudents(newStudents) {
  students = newStudents;
}

export { loadStudents, saveStudents };