import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { ProfessorCourseDetail } from "./ProfessorCourseDetail";

const coursesData = [
  { id: 1, name: "알고리즘", time: "월 09:00 AM - 10:50 AM", room: "G207", status: "수업 진행 중" },
  { id: 2, name: "데이터베이스 설계", time: "수 09:00 AM - 09:50 AM", room: "G201", status: "" },
  { id: 3, name: "운영체제 기초", time: "금 13:00 - 14:50", room: "G208", status: "" },
];

export default function ProfessorCourses() {
  const [semester, setSemester] = useState("2026학년도 1학기");
  const [selectedCourse, setSelectedCourse] = useState<typeof coursesData[0] | null>(null);

  const currentTime = new Date();

  if (selectedCourse) {
    return (
      <ProfessorCourseDetail
        course={selectedCourse}
        onBack={() => setSelectedCourse(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Time Display */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <h1 className="text-3xl font-bold text-zinc-900">내 강의</h1>
        <div className="flex gap-6 sm:gap-8">
          <div className="sm:text-right">
            <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">LOCAL TIME</p>
            <p className="text-lg font-bold text-zinc-900">
              {currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">TODAY</p>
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
            className="appearance-none cursor-pointer rounded-lg border border-zinc-200 bg-white px-4 py-2.5 pr-9 text-sm font-medium text-zinc-700 focus:outline-none focus:ring-2 focus:ring-primary/30"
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
          <div key={course.id} className="bg-white rounded-xl border border-zinc-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:shadow-sm transition-shadow">
            <div>
              {course.status && (
                <span className="inline-block px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100 text-zinc-600 mb-2">
                  {course.status}
                </span>
              )}
              <h3 className="text-lg font-bold text-zinc-900">{course.name}</h3>
            </div>
            <button
              onClick={() => setSelectedCourse(course)}
              className="flex items-center justify-center gap-2 bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-primary-hover transition-colors shrink-0 w-full sm:w-auto"
            >
              강의실 입장 <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}
