import { useState, useEffect } from "react";
import { CheckCircle, AlertCircle, XCircle, Calendar, Clock, ScanFace } from "lucide-react";
import { ProgressBar } from "../../components/ProgressBar";

const todayCourses = [
  { id: 1, code: "G201", name: "알고리즘", professor: "임정택 교수", progress: 14, total: 18, rate: 85 },
  { id: 2, code: "G207", name: "데이터베이스", professor: "마이클 첸 교수", progress: 8, total: 22, rate: 42 },
  { id: 3, code: "G208", name: "데이터 시각화", professor: "엠마 왓슨 교수", progress: 2, total: 16, rate: 12 },
];

const timetableData = [
  { day: 0, startHour: 9, endHour: 11, name: "알고리즘", room: "공학관 201", status: "출석 완료" as const },
  { day: 0, startHour: 13, endHour: 15, name: "인터페이스 디자인", room: "공학관 207", status: "출석 완료" as const },
  { day: 0, startHour: 16, endHour: 17, name: "데이터 시각화", room: "공학관 208", status: "미출석" as const },
  { day: 2, startHour: 10, endHour: 11, name: "데이터 베이스", room: "공학관 201", status: "미출석" as const },
  { day: 2, startHour: 15, endHour: 16, name: "캡스톤 디자인", room: "공학관 211", status: "출석 완료" as const },
  { day: 4, startHour: 10, endHour: 11, name: "창의적 사고", room: "미래관 302", status: "미출석" as const },
  { day: 4, startHour: 13, endHour: 14, name: "네트워크 보안", room: "공학관 208", status: "출석 완료" as const },
];

const days = ["월요일", "화요일", "수요일", "목요일", "금요일"];
const hours = Array.from({ length: 10 }, (_, i) => i + 9);

export default function StudentHome() {
  // Live tracking state
  const [totalPhotos, setTotalPhotos] = useState(45);
  const [recognizedFaces, setRecognizedFaces] = useState(40);
  const [liveStatus, setLiveStatus] = useState<"present" | "away">("present");

  // Stats
  const stats = { attendance: 42, late: 3, absent: 2, attendanceRate: 89.4 };

  useEffect(() => {
    const interval = setInterval(() => {
      setTotalPhotos((prev) => prev + 1);
      const isAway = Math.random() > 0.8;
      setLiveStatus(isAway ? "away" : "present");
      if (!isAway) {
        setRecognizedFaces((prev) => prev + 1);
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const liveRetention = totalPhotos > 0 ? Math.round((recognizedFaces / totalPhotos) * 100) : 0;
  const retentionColorClass = liveRetention >= 90 ? "text-primary" : liveRetention >= 75 ? "text-amber-400" : "text-rose-400";

  return (
    <div className="space-y-8">
      {/* LIVE TRACKING */}
      <section className="bg-zinc-900 rounded-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Left side */}
          <div className="flex-1 p-6 md:p-8 border-b md:border-b-0 md:border-r border-zinc-700">
            <div className="flex items-center gap-3 mb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
              </span>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">LIVE TRACKING</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">알고리즘</h2>
            <p className="text-sm text-zinc-400 flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4" /> 13:00 - 14:30 | 공학관 405
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800 text-sm">
              <ScanFace className="w-4 h-4 text-primary" />
              <span className="text-zinc-300">상태:</span>
              {liveStatus === "present" ? (
                <span className="text-primary font-semibold">카메라 인식됨</span>
              ) : (
                <span className="text-rose-400 font-semibold">자리비움</span>
              )}
            </div>
          </div>
          {/* Right side - Retention */}
          <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
            <div className="flex justify-between items-end mb-3">
              <div>
                <span className="text-sm font-medium text-zinc-400 block">실시간 체류율</span>
                <span className="text-xs text-zinc-500 block mt-1">
                  인식: {recognizedFaces} / {totalPhotos} (총 촬영)
                </span>
              </div>
              <span className={`text-4xl font-bold ${retentionColorClass}`}>
                {liveRetention}%
              </span>
            </div>
            <ProgressBar
              value={liveRetention}
              trackColor="bg-zinc-700"
              height="h-3"
              color={liveRetention >= 90 ? "bg-primary" : liveRetention >= 75 ? "bg-amber-400" : "bg-rose-400"}
            />
            <p className="text-xs text-zinc-500 mt-2 text-right">※ 75% 미만 시 지각/결석 처리</p>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-zinc-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">출석</span>
            <CheckCircle className="w-4 h-4 text-primary" />
          </div>
          <span className="text-3xl font-bold text-zinc-900">{stats.attendance}<span className="text-base font-medium text-zinc-400 ml-1">회</span></span>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">지각</span>
            <AlertCircle className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-3xl font-bold text-zinc-900">{stats.late}<span className="text-base font-medium text-zinc-400 ml-1">회</span></span>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">결석</span>
            <XCircle className="w-4 h-4 text-rose-400" />
          </div>
          <span className="text-3xl font-bold text-zinc-900">{stats.absent}<span className="text-base font-medium text-zinc-400 ml-1">회</span></span>
        </div>
        <div className="bg-zinc-900 rounded-xl p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">출석률</span>
            <Calendar className="w-4 h-4 text-primary" />
          </div>
          <span className="text-3xl font-bold text-white">{stats.attendanceRate}%</span>
          <ProgressBar value={stats.attendanceRate} trackColor="bg-zinc-700" height="h-1.5" className="mt-2" />
        </div>
      </section>

      {/* 오늘의 강의 */}
      <section>
        <h2 className="text-lg font-bold text-zinc-900 mb-4">오늘의 강의</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {todayCourses.map((course) => (
            <div key={course.id} className="bg-white rounded-xl border border-zinc-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-1 rounded-md border border-zinc-200 text-xs font-medium text-zinc-600">
                  {course.code}
                </span>
                <span className="text-2xl font-bold text-zinc-900">{course.rate}%</span>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-1">{course.name}</h3>
              <p className="text-sm text-zinc-400 mb-4">{course.professor}</p>
              <ProgressBar value={course.progress} max={course.total} className="mb-2" />
              <div className="flex justify-between text-xs text-zinc-400">
                <span>진도율</span>
                <span>{course.progress}/{course.total} 완료</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 주간 시간표 */}
      <section>
        <h2 className="text-lg font-bold text-zinc-900 mb-4">주간 시간표</h2>
        <div className="bg-white rounded-xl border border-zinc-200 overflow-x-auto">
          <div className="min-w-[700px]">
            {/* Header */}
            <div className="grid border-b border-zinc-100" style={{ gridTemplateColumns: "64px repeat(5, 1fr)" }}>
              <div className="py-3 px-3 text-xs font-medium text-zinc-500 text-center">시간</div>
              {days.map((day) => (
                <div key={day} className="py-3 px-2 text-xs font-medium text-zinc-500 text-center">{day}</div>
              ))}
            </div>
            {/* Body */}
            <div className="relative grid" style={{ gridTemplateColumns: "64px repeat(5, 1fr)", gridTemplateRows: `repeat(${hours.length}, 96px)` }}>
              {/* Hour labels & row lines */}
              {hours.map((hour, rowIdx) => (
                <div key={hour} className="border-b border-zinc-50 px-3 text-xs text-zinc-400 flex items-center justify-center" style={{ gridColumn: 1, gridRow: rowIdx + 1 }}>
                  {String(hour).padStart(2, "0")}:00
                </div>
              ))}
              {/* Empty grid cells for borders */}
              {hours.map((_, rowIdx) =>
                days.map((__, colIdx) => (
                  <div key={`cell-${rowIdx}-${colIdx}`} className="border-b border-zinc-50" style={{ gridColumn: colIdx + 2, gridRow: rowIdx + 1 }} />
                ))
              )}
              {/* Course blocks (z-10 to cover grid lines) */}
              {timetableData.map((course) => {
                const rowStart = course.startHour - hours[0] + 1;
                const rowEnd = course.endHour - hours[0] + 1;
                const col = course.day + 2;
                const isAttended = course.status === "출석 완료";
                return (
                  <div
                    key={`${course.day}-${course.startHour}`}
                    className="px-1 py-1 overflow-hidden z-10"
                    style={{ gridColumn: col, gridRow: `${rowStart} / ${rowEnd}` }}
                  >
                    <div
                      className={`rounded-lg p-2 h-full overflow-hidden flex flex-col justify-between ${
                        isAttended
                          ? "bg-primary/15 border-l-3 border-primary"
                          : "bg-[#fff1f2] border-l-3 border-rose-300"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-zinc-900 truncate">{course.name}</p>
                        <p className="text-xs text-zinc-500 mt-0.5 truncate">{course.room}</p>
                      </div>
                      <span className={`self-start px-2 py-0.5 rounded-lg text-xs font-medium ${
                        isAttended
                          ? "bg-zinc-800 text-white"
                          : "bg-rose-500 text-white"
                      }`}>
                        {course.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
