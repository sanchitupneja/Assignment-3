import { useState } from "react";

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !marks) return;

    addStudent(name, marks);
    setName("");
    setMarks("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 mb-6 flex-wrap"
    >
      <input
        type="text"
        placeholder="Student Name"
        className="border p-2 rounded-lg flex-1"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Marks"
        className="border p-2 rounded-lg w-32"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
        Add
      </button>
    </form>
  );
}

export default AddStudentForm;