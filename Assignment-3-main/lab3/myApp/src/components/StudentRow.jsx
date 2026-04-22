function StudentRow({ student, updateMarks }) {
  const isPass = student.marks >= 40;

  return (
    <tr className="text-center border-b">
      <td className="p-2">{student.name}</td>

      <td className="p-2">
        <input
          type="number"
          value={student.marks}
          onChange={(e) =>
            updateMarks(student.id, e.target.value)
          }
          className="border rounded px-2 py-1 w-20 text-center"
        />
      </td>

      <td
        className={`p-2 font-semibold ${
          isPass ? "text-green-600" : "text-red-600"
        }`}
      >
        {isPass ? "Pass" : "Fail"}
      </td>
    </tr>
  );
}

export default StudentRow;