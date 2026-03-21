import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ArrowRight, Eye, MessageSquare, X, Clock, MapPin, Lock, Send, Edit2, Trash2 } from "lucide-react";
import { toast } from "sonner";

const coursesData = [
  { id: 1, name: "알고리즘", time: "월 09:00 AM - 10:50 AM", room: "G207", status: "수업 진행 중" as const },
  { id: 2, name: "데이터베이스 설계", time: "수 09:00 AM - 09:50 AM", room: "G201", status: "" as const },
  { id: 3, name: "운영체제 기초", time: "금 13:00 - 14:50", room: "G208", status: "" as const },
];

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

const noticesData = [
  { id: 1, tag: "공지", date: "2023.10.24", title: "중간고사 일정 및 시험 범위 안내", desc: "이번 학기 중간고사는 11월 1일 수요일 오프라인으로 진행됩니다. 챕터 1부터 5까지...", views: 1242, comments: 2 },
  { id: 2, tag: "공지", date: "2023.10.20", title: "제 4주차 알고리즘 실습 보강 안내", desc: "지난 목요일 휴강에 따른 보강이 이번주 금요일 18시에 실습실 A에서 진행될 예정입니다.", views: 856, comments: 0 },
  { id: 3, tag: "공지", date: "2023.10.15", title: "Dynamic Programming 심화 학습 자료 배포", desc: "어려운 DP 알고리즘을 쉽게 이해할 수 있는 시각화 자료를 강의실에 업로드 하였습니다.", views: 531, comments: 1 },
  { id: 4, tag: "공지", date: "2023.10.12", title: "과제 제출 기한 연장 공지 (Assignment #1)", desc: "학생들의 요청으로 첫 번째 과제 제출 기한을 3일 연장합니다. 새로운 기한은 10월 20일까지입니다.", views: 927, comments: 0 },
];

const statusColors = {
  "출석": "bg-[#C5D83B]/20 text-[#5a6b10]",
  "지각": "bg-amber-100 text-amber-700",
  "결석": "bg-rose-100 text-rose-700",
};

type ViewMode = "list" | "course-detail";

export default function ProfessorCourses() {
  const [semester, setSemester] = useState("2026학년도 1학기");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedCourse, setSelectedCourse] = useState(coursesData[0]);
  const [activeTab, setActiveTab] = useState<"attendance" | "notices" | "qa">("attendance");
  const [showNoticeModal, setShowNoticeModal] = useState(false);
  const [answerText, setAnswerText] = useState("");
  const [answeringFor, setAnsweringFor] = useState<number | null>(null);

  const [qaData] = useState([
    { id: 1, author: "익명", question: "SQL JOIN에 대해 질문있습니다", answer: null as string | null, isPrivate: false, date: "2026-03-11", status: "미답변" as const },
    { id: 2, author: "익명", question: "중간고사 범위가 어떻게 되나요?", answer: "챕터 1~5까지입니다.", isPrivate: false, date: "2026-03-12", status: "답변완료" as const },
    { id: 3, author: "익명", question: "React Hook 사용법 문의", answer: "useState와 useEffect를 참고하세요.", isPrivate: true, date: "2026-03-12", status: "답변완료" as const },
  ]);

  const handleAnswerQuestion = (questionId: number) => {
    if (!answerText.trim()) {
      toast.error("답변을 입력해주세요");
      return;
    }
    toast.success("답변이 등록되었습니다");
    setAnswerText("");
    setAnsweringFor(null);
  };

  const handleEnterCourse = (course: typeof coursesData[0]) => {
    setSelectedCourse(course);
    setViewMode("course-detail");
    setActiveTab("attendance");
  };

  const currentTime = new Date();

  if (viewMode === "course-detail") {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <button onClick={() => setViewMode("list")} className="text-sm text-zinc-400 hover:text-zinc-600 mb-2 flex items-center gap-1">
              <ChevronLeft className="w-4 h-4" /> 강의 목록으로
            </button>
            <h1 className="text-3xl font-bold text-zinc-900">{selectedCourse.name}</h1>
            <p className="text-sm text-zinc-400 mt-1 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5" /> {selectedCourse.time} | {selectedCourse.room}
            </p>
          </div>
          <div className="text-right">
            <div>
              <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">LOCAL TIME</p>
              <p className="text-lg font-bold text-zinc-900">
                {currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}
              </p>
            </div>
            <div className="mt-1">
              <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">TODAY</p>
              <p className="text-lg font-bold text-zinc-900">
                {currentTime.toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <div className="flex border-b border-zinc-100">
            {[
              { key: "attendance", label: "출결 관리" },
              { key: "notices", label: "공지사항" },
              { key: "qa", label: "Q&A" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-6 py-4 text-sm font-medium relative ${
                  activeTab === tab.key ? "text-zinc-900" : "text-zinc-400 hover:text-zinc-600"
                }`}
              >
                {tab.label}
                {activeTab === tab.key && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C5D83B]" />}
              </button>
            ))}
            {activeTab === "notices" && (
              <div className="ml-auto flex items-center pr-4">
                <button
                  onClick={() => setShowNoticeModal(true)}
                  className="bg-zinc-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-zinc-800"
                >
                  공지사항 작성
                </button>
              </div>
            )}
          </div>

          {/* Tab Content */}
          {activeTab === "attendance" && (
            <div>
              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 p-6">
                {[
                  { label: "총원", value: "42", color: "border-zinc-300" },
                  { label: "출석", value: "38", color: "border-[#C5D83B]" },
                  { label: "지각", value: "2", color: "border-blue-400" },
                  { label: "결석", value: "2", color: "border-rose-400" },
                ].map((stat) => (
                  <div key={stat.label} className={`bg-zinc-50 rounded-lg p-4 border-t-2 ${stat.color}`}>
                    <p className="text-xs text-zinc-400">{stat.label}</p>
                    <p className="text-3xl font-bold text-zinc-900 mt-1">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Table */}
              <div className="px-6 pb-6">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-zinc-100">
                      <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400">학번</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-zinc-400">성명</th>
                      <th className="text-center px-4 py-3 text-xs font-medium text-zinc-400">출결 상태</th>
                      <th className="text-center px-4 py-3 text-xs font-medium text-zinc-400">수동 수정</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50">
                    {attendanceData.map((student) => (
                      <tr key={student.studentId} className="hover:bg-zinc-50/50">
                        <td className="px-4 py-3 text-sm text-zinc-600">{student.studentId}</td>
                        <td className="px-4 py-3 text-sm font-medium text-zinc-900">{student.name}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${statusColors[student.status]}`}>
                            {student.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <button className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${student.status === "출석" ? "bg-[#C5D83B] text-white" : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"}`}>✓</button>
                            <button className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${student.status === "지각" ? "bg-amber-400 text-white" : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"}`}>⏰</button>
                            <button className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${student.status === "결석" ? "bg-rose-500 text-white" : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200"}`}>✕</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex justify-center items-center gap-1 py-4 border-t border-zinc-100">
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100"><ChevronLeft className="w-4 h-4" /></button>
                {[1, 2, 3, 4].map((p) => (
                  <button key={p} className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${p === 1 ? "bg-zinc-900 text-white" : "text-zinc-500 hover:bg-zinc-100"}`}>{p}</button>
                ))}
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
          )}

          {activeTab === "notices" && (
            <div>
              <div className="px-6 py-3 text-sm text-zinc-400 border-b border-zinc-50 flex items-center justify-between">
                <span>총 128개의 게시물</span>
              </div>
              <div className="divide-y divide-zinc-50">
                {noticesData.map((notice) => (
                  <div key={notice.id} className="px-6 py-5 hover:bg-zinc-50/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-100 text-zinc-600">{notice.tag}</span>
                      <span className="text-xs text-zinc-400">{notice.date}</span>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-zinc-900 mb-1">{notice.title}</h3>
                        <p className="text-sm text-zinc-400 truncate">{notice.desc}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 text-xs text-zinc-400">
                        <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {notice.views.toLocaleString()}</span>
                        {notice.comments > 0 && <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" /> {notice.comments}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center items-center gap-1 py-6 border-t border-zinc-100">
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100"><ChevronLeft className="w-4 h-4" /></button>
                {[1, 2, 3, 4].map((p) => (
                  <button key={p} className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${p === 1 ? "bg-zinc-900 text-white" : "text-zinc-500 hover:bg-zinc-100"}`}>{p}</button>
                ))}
                <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
          )}

          {activeTab === "qa" && (
            <div>
              <div className="px-6 py-3 text-sm text-zinc-400 border-b border-zinc-50">
                학생 질문 목록
              </div>
              {qaData.length > 0 ? (
                <div className="divide-y divide-zinc-50">
                  {qaData.map((q) => (
                    <div key={q.id} className="px-6 py-5">
                      {/* Question header */}
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-100 text-zinc-600">{q.author}</span>
                        {q.isPrivate && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-white flex items-center gap-1">
                            <Lock className="w-2.5 h-2.5" /> 비밀글
                          </span>
                        )}
                        {!q.answer && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-amber-100 text-amber-700 animate-pulse">미답변</span>
                        )}
                        <span className="text-xs text-zinc-400">{q.date}</span>
                      </div>
                      {/* Question content */}
                      <h4 className="text-base font-semibold text-zinc-900 mb-3">{q.question}</h4>

                      {/* Answer display */}
                      {q.answer ? (
                        <div className="p-4 bg-[#C5D83B]/10 rounded-lg border border-[#C5D83B]/20">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-semibold text-[#5a6b10] bg-[#C5D83B]/30 px-2 py-0.5 rounded">내 답변</span>
                            <div className="flex gap-1">
                              <button className="text-xs text-zinc-400 hover:text-zinc-600 px-2 py-1 rounded hover:bg-zinc-100">수정</button>
                              <button className="text-xs text-zinc-400 hover:text-rose-500 px-2 py-1 rounded hover:bg-zinc-100">삭제</button>
                            </div>
                          </div>
                          <p className="text-sm text-zinc-700">{q.answer}</p>
                        </div>
                      ) : (
                        <div>
                          {answeringFor === q.id ? (
                            <div className="space-y-3 mt-2">
                              <div>
                                <label className="text-sm font-medium text-zinc-700 mb-1 block flex items-center gap-1">
                                  <Send className="w-3.5 h-3.5" /> 답변 작성
                                </label>
                                <textarea
                                  placeholder="답변을 입력하세요..."
                                  value={answerText}
                                  onChange={(e) => setAnswerText(e.target.value)}
                                  rows={3}
                                  className="w-full rounded-lg border border-zinc-200 p-3 text-sm resize-none placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B]"
                                />
                              </div>
                              <div className="flex gap-2 justify-end">
                                <button
                                  onClick={() => { setAnsweringFor(null); setAnswerText(""); }}
                                  className="text-sm text-zinc-500 px-4 py-2 hover:text-zinc-700"
                                >
                                  취소
                                </button>
                                <button
                                  onClick={() => handleAnswerQuestion(q.id)}
                                  className="bg-zinc-900 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-zinc-800"
                                >
                                  답변 등록
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => setAnsweringFor(q.id)}
                              className="mt-2 w-full bg-zinc-100 text-zinc-700 text-sm font-medium py-3 rounded-lg hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
                            >
                              <Edit2 className="w-4 h-4" /> 이 질문에 답변하기
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center py-16">
                  <MessageSquare className="w-10 h-10 text-zinc-200 mx-auto mb-3" />
                  <p className="text-sm text-zinc-400">등록된 질문이 없습니다</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Notice Write Modal */}
        {showNoticeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/30 backdrop-blur-sm px-4">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow-xl w-full max-w-lg">
              <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-zinc-900 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-zinc-400" /> 공지사항 작성하기
                </h2>
                <button onClick={() => setShowNoticeModal(false)} className="w-8 h-8 rounded-lg hover:bg-zinc-100 flex items-center justify-center">
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium text-zinc-700 mb-2 block">제목</label>
                  <input placeholder="공지사항 제목" className="w-full rounded-lg border border-zinc-200 p-3 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B]" />
                </div>
                <div>
                  <label className="text-sm font-medium text-zinc-700 mb-2 block">내용</label>
                  <div className="border border-zinc-200 rounded-lg overflow-hidden">
                    <div className="flex items-center gap-1 px-3 py-2 border-b border-zinc-100 bg-zinc-50">
                      <button className="w-7 h-7 rounded hover:bg-zinc-200 flex items-center justify-center text-xs font-bold">B</button>
                      <button className="w-7 h-7 rounded hover:bg-zinc-200 flex items-center justify-center text-xs italic">I</button>
                      <button className="w-7 h-7 rounded hover:bg-zinc-200 flex items-center justify-center text-xs">&lt;/&gt;</button>
                    </div>
                    <textarea className="w-full p-3 text-sm resize-none h-32 focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-zinc-700 mb-2 block">파일 첨부</label>
                  <div className="border-2 border-dashed border-zinc-200 rounded-lg p-6 text-center">
                    <p className="text-sm text-zinc-500">파일 첨부하기 <span className="text-zinc-400">(최대 10MB)</span></p>
                    <p className="text-xs text-zinc-400 mt-1">또는 파일을 여기로 끌어다 놓으세요</p>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-zinc-100 flex justify-end gap-3">
                <button onClick={() => setShowNoticeModal(false)} className="text-sm text-zinc-500 hover:text-zinc-700 px-4 py-2">취소</button>
                <button
                  onClick={() => { setShowNoticeModal(false); toast.success("공지사항이 등록되었습니다"); }}
                  className="bg-zinc-900 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-zinc-800 flex items-center gap-2"
                >
                  등록하기 <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Time Display */}
      <div className="flex items-start justify-between">
        <h1 className="text-3xl font-bold text-zinc-900">내 강의</h1>
        <div className="flex gap-8">
          <div className="text-right">
            <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">LOCAL TIME</p>
            <p className="text-lg font-bold text-zinc-900">
              {currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">TODAY</p>
            <p className="text-lg font-bold text-zinc-900">
              {currentTime.toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
        </div>
      </div>

      {/* Semester Selector */}
      <div className="flex justify-end">
        <div className="relative">
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="appearance-none cursor-pointer rounded-lg border border-zinc-200 bg-white px-4 py-2.5 pr-9 text-sm font-medium text-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30"
          >
            <option>2026학년도 1학기</option>
            <option>2025학년도 2학기</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
        </div>
      </div>

      {/* Course List */}
      <div className="space-y-4">
        {coursesData.map((course) => (
          <div key={course.id} className="bg-white rounded-xl border border-zinc-200 p-6 flex items-center justify-between hover:shadow-sm transition-shadow">
            <div>
              {course.status && (
                <span className="inline-block px-2.5 py-1 rounded-md text-[10px] font-medium bg-zinc-100 text-zinc-600 mb-2">
                  {course.status}
                </span>
              )}
              <h3 className="text-lg font-bold text-zinc-900">{course.name}</h3>
            </div>
            <button
              onClick={() => handleEnterCourse(course)}
              className="flex items-center gap-2 bg-[#C5D83B] text-zinc-900 text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#b8cb30] transition-colors shrink-0"
            >
              강의실 입장 <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-1 pt-4">
        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100"><ChevronLeft className="w-4 h-4" /></button>
        {[1, 2, 3].map((p) => (
          <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${p === page ? "bg-zinc-900 text-white" : "text-zinc-500 hover:bg-zinc-100"}`}>{p}</button>
        ))}
        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100"><ChevronRight className="w-4 h-4" /></button>
      </div>
    </div>
  );
}
