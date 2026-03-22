import { useState, useCallback } from "react";
import { useNavigate } from "react-router";
import { Calendar, MoreHorizontal, ArrowRight } from "lucide-react";
import { ScrollableCardList } from "../../components/ScrollableCardList";
import { ATTENDANCE_STATUS_COLORS } from "../../constants/attendance";
import { ProgressBar } from "../../components/ProgressBar";
import { StatusBadge } from "../../components/StatusBadge";
import { Pagination } from "../../components/Pagination";
import { FilterTabs } from "../../components/FilterTabs";
import { FormModal } from "../../components/FormModal";
import { PageHeader } from "../../components/PageHeader";

const coursesSummary = [
  { name: "알고리즘", professor: "임정택 교수님", rate: 95 },
  { name: "인터페이스 디자인", professor: "김철수 교수님", rate: 90 },
  { name: "데이터 시각화", professor: "엠마 왓슨 교수님", rate: 85 },
  { name: "데이터 베이스", professor: "마이클 첸 교수님", rate: 100 },
  { name: "창의적 사고", professor: "박지성 교수님", rate: 88 },
  { name: "네트워크 보안", professor: "이영희 교수님", rate: 92 },
  { name: "캡스톤 디자인", professor: "임정택 교수님", rate: 78 },
];

const detailedRecords = [
  { date: "2026.05.19 (월)", course: "알고리즘", status: "출석" as const, note: "정상 인증" },
  { date: "2026.05.19 (월)", course: "인터페이스 디자인", status: "출석" as const, note: "정상 인증" },
  { date: "2026.05.16 (금)", course: "창의적 사고", status: "결석" as const, note: "-" },
  { date: "2026.05.14 (수)", course: "데이터 베이스", status: "출석" as const, note: "정상 인증" },
  { date: "2026.05.12 (월)", course: "데이터 시각화", status: "출석" as const, note: "정상 인증" },
];

export default function StudentStats() {
  const navigate = useNavigate();
  const [semester, setSemester] = useState("2026년 1학기");
  const [filter, setFilter] = useState<"전체" | "출석" | "결석">("전체");
  const [showAbsenceModal, setShowAbsenceModal] = useState(false);
  const [absenceCategory, setAbsenceCategory] = useState("병가");
  const [page, setPage] = useState(1);
  const [scrollPage] = useState(() => {
    const saved = sessionStorage.getItem("statsScrollPage");
    return saved ? parseInt(saved, 10) : 0;
  });
  const handleScrollPageChange = useCallback((p: number) => {
    sessionStorage.setItem("statsScrollPage", String(p));
  }, []);

  const filteredRecords = filter === "전체"
    ? detailedRecords
    : detailedRecords.filter((r) => r.status === filter);

  return (
    <div className="space-y-8">
      {/* Header */}
      <PageHeader
        title="출석 현황"
        description="2026학년도 1학기 실시간 출결 현황입니다."
        actions={
          <button className="flex items-center gap-2 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50">
            <Calendar className="w-4 h-4" /> {semester}
          </button>
        }
      />

      {/* 학기별 출결 요약 */}
      <section>
        <h2 className="text-lg font-bold text-zinc-900 mb-4">학기별 출결 요약</h2>
        <ScrollableCardList initialPage={scrollPage} onPageChange={handleScrollPageChange}>
          {coursesSummary.map((course, index) => (
            <div
              key={course.name}
              onClick={() => navigate(`/student/stats/${index + 1}`)}
              className="bg-white rounded-xl border border-zinc-200 p-5 cursor-pointer hover:shadow-md hover:border-primary/50 transition-all group min-w-[80%] sm:min-w-[calc(50%-8px)] lg:min-w-[calc(25%-12px)] flex-shrink-0"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold text-zinc-900">{course.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-zinc-900">{course.rate}%</span>
                  <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-primary transition-colors" />
                </div>
              </div>
              <p className="text-xs text-zinc-400 mb-3">{course.professor}</p>
              <ProgressBar value={course.rate} className="mb-1" />
              <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">ATTENDANCE RATE</p>
            </div>
          ))}
        </ScrollableCardList>
      </section>

      {/* 상세 출결 내역 */}
      <section>
        <h2 className="text-lg font-bold text-zinc-900 mb-4">상세 출결 내역</h2>

        {/* Filter tabs */}
        <FilterTabs options={["전체", "출석", "결석"] as const} value={filter} onChange={setFilter} className="mb-4" />

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {filteredRecords.map((record, i) => (
            <div key={i} className="bg-white rounded-xl border border-zinc-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-zinc-900">{record.course}</span>
                <StatusBadge status={record.status} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">{record.date}</span>
                {record.status === "결석" ? (
                  <button
                    onClick={() => setShowAbsenceModal(true)}
                    className="text-xs font-medium bg-zinc-900 text-white px-3 py-1.5 rounded-md hover:bg-zinc-800"
                  >
                    이의 신청
                  </button>
                ) : (
                  <span className="text-xs text-zinc-400">{record.note}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden sm:block bg-white rounded-xl border border-zinc-200 overflow-x-auto">
          <table className="w-full min-w-[600px]">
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
                    <StatusBadge status={record.status} />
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
          <Pagination currentPage={page} totalPages={3} onPageChange={setPage} className="py-6 border-t border-zinc-100" />
        </div>
      </section>

      {/* 공결 신청 모달 */}
      <FormModal
        open={showAbsenceModal}
        onClose={() => setShowAbsenceModal(false)}
        title="공결 신청"
        footer={<>
          <button onClick={() => setShowAbsenceModal(false)} className="text-sm text-zinc-500 px-4 py-2 hover:text-zinc-700">취소</button>
          <button className="bg-zinc-900 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-zinc-800">신청하기</button>
        </>}
      >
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
            <input value="창의적 사고" disabled className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 text-sm text-zinc-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-zinc-700 mb-1 block flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> 수업 날짜
            </label>
            <input value="2026년 5월 16일 (금)" disabled className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 text-sm text-zinc-500" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700 mb-1 block">내용</label>
          <textarea placeholder="공결 사유" className="w-full rounded-lg border border-zinc-200 p-3 text-sm resize-none h-28 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700 mb-1 block">증빙 서류 첨부</label>
          <div className="border-2 border-dashed border-zinc-200 rounded-lg p-6 text-center">
            <p className="text-sm text-zinc-500">클릭하거나 파일을 여기로 끌어다 놓으세요</p>
            <p className="text-xs text-zinc-400 mt-1">PDF, JPG, PNG 파일 (최대 10MB)</p>
          </div>
        </div>
      </FormModal>
    </div>
  );
}
