import StudentRow from "./StudentRow";

function StudentTable({ students, updateMarks }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-200 text-gray-700">
          <th className="p-2">Name</th>
          <th className="p-2">Marks</th>
          <th className="p-2">Status</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <StudentRow
            key={student.id}
            student={student}
            updateMarks={updateMarks}
          />
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;