import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", marks: 75 },
    { id: 2, name: "Riya", marks: 32 },
    { id: 3, name: "Karan", marks: 50 }
  ]);

  const addStudent = (name, marks) => {
    const newStudent = {
      id: Date.now(),
      name,
      marks: Number(marks)
    };
    setStudents([...students, newStudent]);
  };

  const updateMarks = (id, newMarks) => {
    const updated = students.map((s) =>
      s.id === id ? { ...s, marks: Number(newMarks) } : s
    );
    setStudents(updated);
  };

  const total = students.length;
  const passed = students.filter(s => s.marks >= 40).length;
  const failed = students.filter(s => s.marks < 40).length;
  const avg =
    students.reduce((acc, s) => acc + s.marks, 0) / total;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6">

        <Header />

        <AddStudentForm addStudent={addStudent} />

        <StudentTable students={students} updateMarks={updateMarks} />

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4 text-center">
          <div className="bg-blue-100 p-4 rounded-xl">Total: {total}</div>
          <div className="bg-yellow-100 p-4 rounded-xl">Avg: {avg.toFixed(1)}</div>
          <div className="bg-green-100 p-4 rounded-xl">Passed: {passed}</div>
          <div className="bg-red-100 p-4 rounded-xl">Failed: {failed}</div>
        </div>

      </div>
    </div>
  );
}

export default App;