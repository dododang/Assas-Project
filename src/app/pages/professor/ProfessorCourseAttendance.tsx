import { useState } from "react";
import { StatusBadge } from "../../components/StatusBadge";
import { Pagination } from "../../components/Pagination";

const attendanceData = [
  { studentId: "202110898", name: "강신우", status: "출석" as const },
  { studentId: "202110326", name: "이승훈", status: "지각" as const },
  { studentId: "202110595", name: "임정택", status: "결석" as const },
  { studentId: "202310262", name: "이요한", status: "출석" as const },
  { studentId: "202310265", name: "김동아", status: "출석" as const },
  { studentId: "202410262", name: "ㅇㅇㅇ", status: "출석" as const },
  { studentId: "202410595", name: "ㅇㅇㅇ", status: "출석" as const },
  { studentId: "202410600", name: "ㅇㅇㅇ", status: "출석" as const },
  { studentId: "202410658", name: "ㅇㅇㅇ", status: "출석" as const },
  { studentId: "202410875", name: "ㅇㅇㅇ", status: "출석" as const },
  { studentId: "202410955", name: "ㅇㅇㅇ", status: "출석" as const },
];

export function ProfessorCourseAttendance() {
  const [page, setPage] = useState(1);

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6">
        {[
          { label: "총원", value: "42", color: "border-zinc-300" },
          { label: "출석", value: "38", color: "border-primary" },
          { label: "지각", value: "2", color: "border-blue-400" },
          { label: "결석", value: "2", color: "border-rose-400" },
        ].map((stat) => (
          <div key={stat.label} className={`bg-zinc-50 rounded-lg p-3 sm:p-4 border-t-2 ${stat.color}`}>
            <p className="text-xs text-zinc-400">{stat.label}</p>
            <p className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="px-6 pb-6 overflow-x-auto">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr className="border-b border-zinc-100">
              <th className="text-left px-4 py-3 text-xs font-medium text-zinc-500">학번</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-zinc-500">성명</th>
              <th className="text-center px-4 py-3 text-xs font-medium text-zinc-500">출결 상태</th>
              <th className="text-center px-4 py-3 text-xs font-medium text-zinc-500">수동 수정</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {attendanceData.map((student) => (
              <tr key={student.studentId} className="hover:bg-zinc-50/50">
                <td className="px-4 py-3 text-sm text-zinc-600">{student.studentId}</td>
                <td className="px-4 py-3 text-sm font-medium text-zinc-900">{student.name}</td>
                <td className="px-4 py-3 text-center">
                  <StatusBadge status={student.status} />
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <button className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${student.status === "출석" ? "bg-primary text-white" : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"}`}>✓</button>
                    <button className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${student.status === "지각" ? "bg-amber-400 text-white" : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"}`}>⏰</button>
                    <button className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${student.status === "결석" ? "bg-rose-500 text-white" : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"}`}>✕</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={page} totalPages={4} onPageChange={setPage} className="py-4 border-t border-zinc-100" />
    </div>
  );
}
