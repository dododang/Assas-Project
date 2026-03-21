import { useState } from "react";
import { useNavigate } from "react-router";
import { Calendar, ChevronLeft, ChevronRight, MoreHorizontal, ArrowRight } from "lucide-react";

const coursesSummary = [
  { name: "컴퓨터 네트워크", professor: "김교수 교수님", rate: 95 },
  { name: "데이터베이스 실습", professor: "이교수 교수님", rate: 90 },
  { name: "운영체제", professor: "박교수 교수님", rate: 85 },
  { name: "알고리즘 분석", professor: "최교수 교수님", rate: 100 },
];

const detailedRecords = [
  { date: "2026.05.20 (월)", course: "컴퓨터 네트워크", status: "출석" as const, note: "정상 인증" },
  { date: "2026.05.17 (금)", course: "데이터베이스", status: "결석" as const, note: "-" },
  { date: "2026.05.15 (수)", course: "운영체제", status: "출석" as const, note: "정상 인증" },
  { date: "2026.05.13 (월)", course: "컴퓨터 네트워크", status: "출석" as const, note: "정상 인증" },
  { date: "2026.05.10 (금)", course: "데이터베이스", status: "출석" as const, note: "정상 인증" },
];

const statusColors = {
  "출석": "bg-[#C5D83B]/20 text-[#5a6b10]",
  "결석": "bg-rose-100 text-rose-700",
  "지각": "bg-amber-100 text-amber-700",
};

export default function StudentStats() {
  const navigate = useNavigate();
  const [semester, setSemester] = useState("2026년 1학기");
  const [filter, setFilter] = useState<"전체" | "출석" | "결석">("전체");
  const [showAbsenceModal, setShowAbsenceModal] = useState(false);
  const [absenceCategory, setAbsenceCategory] = useState("병가");
  const [page, setPage] = useState(1);

  const filteredRecords = filter === "전체"
    ? detailedRecords
    : detailedRecords.filter((r) => r.status === filter);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">출석 현황</h1>
          <p className="text-sm text-zinc-400 mt-1">2026학년도 1학기 실시간 출결 현황입니다.</p>
        </div>
        <button className="flex items-center gap-2 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50">
          <Calendar className="w-4 h-4" /> {semester}
        </button>
      </div>

      {/* 학기별 출결 요약 */}
      <section>
        <h2 className="text-lg font-bold text-zinc-900 mb-4">학기별 출결 요약</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coursesSummary.map((course, index) => (
            <div
              key={course.name}
              onClick={() => navigate(`/student/stats/${index + 1}`)}
              className="bg-white rounded-xl border border-zinc-200 p-5 cursor-pointer hover:shadow-md hover:border-[#C5D83B]/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold text-zinc-900">{course.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-zinc-900">{course.rate}%</span>
                  <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-[#C5D83B] transition-colors" />
                </div>
              </div>
              <p className="text-xs text-zinc-400 mb-3">{course.professor}</p>
              <div className="w-full bg-zinc-100 rounded-full h-2 mb-1">
                <div className="h-full rounded-full bg-[#C5D83B]" style={{ width: `${course.rate}%` }} />
              </div>
              <p className="text-[10px] text-zinc-400 uppercase tracking-wider mt-1">ATTENDANCE RATE</p>
            </div>
          ))}
        </div>
      </section>

      {/* 상세 출결 내역 */}
      <section>
        <h2 className="text-lg font-bold text-zinc-900 mb-4">상세 출결 내역</h2>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-4">
          {(["전체", "출석", "결석"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                filter === f
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/50">
                <th className="text-left px-6 py-3 text-xs font-medium text-zinc-500">날짜</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-zinc-500">강의명</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-zinc-500">출결 상태</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-zinc-500">비고</th>
                <th className="text-right px-6 py-3 text-xs font-medium text-zinc-500">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {filteredRecords.map((record, i) => (
                <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-zinc-600">{record.date}</td>
                  <td className="px-6 py-4 text-sm font-medium text-zinc-900">{record.course}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${statusColors[record.status]}`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{record.note}</td>
                  <td className="px-6 py-4 text-right">
                    {record.status === "결석" ? (
                      <button
                        onClick={() => setShowAbsenceModal(true)}
                        className="text-xs font-medium bg-zinc-900 text-white px-3 py-1.5 rounded-md hover:bg-zinc-800"
                      >
                        이의 신청
                      </button>
                    ) : (
                      <button className="text-zinc-300 hover:text-zinc-500">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-1 py-6 border-t border-zinc-100">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100"><ChevronLeft className="w-4 h-4" /></button>
            {[1, 2, 3].map((p) => (
              <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${p === page ? "bg-zinc-900 text-white" : "text-zinc-500 hover:bg-zinc-100"}`}>{p}</button>
            ))}
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* 공결 신청 모달 */}
      {showAbsenceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/30 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-xl w-full max-w-md">
            <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-zinc-900">공결 신청</h2>
              <button onClick={() => setShowAbsenceModal(false)} className="text-zinc-400 hover:text-zinc-600">
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-zinc-700 mb-2 block">카테고리 선택</label>
                <div className="flex gap-2 flex-wrap">
                  {["병가", "예비군", "경조사", "기타"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setAbsenceCategory(cat)}
                      className={`px-3.5 py-2 rounded-full text-sm font-medium border transition-colors ${
                        absenceCategory === cat
                          ? "bg-zinc-900 text-white border-zinc-900"
                          : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-zinc-700 mb-1 block">강의명</label>
                  <input value="데이터베이스" disabled className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 text-sm text-zinc-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-zinc-700 mb-1 block flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> 수업 날짜
                  </label>
                  <input value="2026년 5월 17일 (금)" disabled className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 text-sm text-zinc-500" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-zinc-700 mb-1 block">내용</label>
                <textarea placeholder="공결 사유" className="w-full rounded-lg border border-zinc-200 p-3 text-sm resize-none h-28 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30" />
              </div>
              <div>
                <label className="text-sm font-medium text-zinc-700 mb-1 block">증빙 서류 첨부</label>
                <div className="border-2 border-dashed border-zinc-200 rounded-lg p-6 text-center">
                  <p className="text-sm text-zinc-500">클릭하거나 파일을 여기로 끌어다 놓으세요</p>
                  <p className="text-xs text-zinc-400 mt-1">PDF, JPG, PNG 파일 (최대 10MB)</p>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-zinc-100 flex justify-end gap-3">
              <button onClick={() => setShowAbsenceModal(false)} className="text-sm text-zinc-500 px-4 py-2 hover:text-zinc-700">취소</button>
              <button className="bg-zinc-900 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-zinc-800">신청하기</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
