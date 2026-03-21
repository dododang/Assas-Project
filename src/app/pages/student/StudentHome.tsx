import { useState, useEffect } from "react";
import { CheckCircle, AlertCircle, XCircle, Calendar, Clock, ScanFace } from "lucide-react";

const todayCourses = [
  { id: 1, code: "G201", name: "알고리즘", professor: "임정택 교수", progress: 14, total: 18, rate: 85 },
  { id: 2, code: "G207", name: "데이터베이스", professor: "마이클 첸 교수", progress: 8, total: 22, rate: 42 },
  { id: 3, code: "G208", name: "데이터 시각화", professor: "엠마 왓슨 교수", progress: 2, total: 16, rate: 12 },
];

const timetableData = [
  { day: 0, startHour: 9, endHour: 11, name: "알고리즘", room: "공학관 201", status: "출석 완료" as const },
  { day: 1, startHour: 13, endHour: 15, name: "인터페이스 디자인", room: "공학관 207", status: "출석 완료" as const },
  { day: 1, startHour: 16, endHour: 17, name: "데이터 시각화", room: "공학관 208", status: "미출석" as const },
  { day: 2, startHour: 10, endHour: 11, name: "데이터 베이스", room: "공학관 201", status: "미출석" as const },
  { day: 3, startHour: 10, endHour: 11, name: "창의적 사고", room: "미래관 302", status: "미출석" as const },
  { day: 3, startHour: 13, endHour: 14, name: "네트워크 보안", room: "공학관 208", status: "출석 완료" as const },
  { day: 4, startHour: 15, endHour: 16, name: "캡스톤 디자인", room: "공학관 211", status: "출석 완료" as const },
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

  return (
    <div className="space-y-8">
      {/* LIVE TRACKING */}
      <section className="bg-zinc-900 rounded-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Left side */}
          <div className="flex-1 p-6 md:p-8 border-b md:border-b-0 md:border-r border-zinc-700">
            <div className="flex items-center gap-3 mb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4566A8] opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#4566A8]" />
              </span>
              <span className="text-xs font-semibold text-[#4566A8] uppercase tracking-wider">LIVE TRACKING</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">알고리즘</h2>
            <p className="text-sm text-zinc-400 flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4" /> 13:00 - 14:30 | 공학관 405
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800 text-sm">
              <ScanFace className="w-4 h-4 text-[#4566A8]" />
              <span className="text-zinc-300">상태:</span>
              {liveStatus === "present" ? (
                <span className="text-[#4566A8] font-semibold">카메라 인식됨</span>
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
              <span className={`text-4xl font-bold ${
                liveRetention >= 90 ? "text-[#4566A8]" : liveRetention >= 75 ? "text-amber-400" : "text-rose-400"
              }`}>
                {liveRetention}%
              </span>
            </div>
            <div className="w-full bg-zinc-700 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  liveRetention >= 90 ? "bg-[#4566A8]" : liveRetention >= 75 ? "bg-amber-400" : "bg-rose-400"
                }`}
                style={{ width: `${liveRetention}%` }}
              />
            </div>
            <p className="text-xs text-zinc-500 mt-2 text-right">※ 75% 미만 시 지각/결석 처리</p>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-zinc-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">출석</span>
            <CheckCircle className="w-4 h-4 text-[#4566A8]" />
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
            <Calendar className="w-4 h-4 text-[#4566A8]" />
          </div>
          <span className="text-3xl font-bold text-white">{stats.attendanceRate}%</span>
          <div className="w-full bg-zinc-700 rounded-full h-1.5 mt-2">
            <div className="h-full rounded-full bg-[#4566A8]" style={{ width: `${stats.attendanceRate}%` }} />
          </div>
        </div>
      </section>

      {/* 오늘의 강의 */}
      <section>
        <h1 className="text-2xl font-bold text-zinc-900 mb-6">오늘의 강의</h1>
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
              <div className="w-full bg-zinc-100 rounded-full h-2 mb-2">
                <div
                  className="h-full rounded-full bg-[#4566A8]"
                  style={{ width: `${(course.progress / course.total) * 100}%` }}
                />
              </div>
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
        <h2 className="text-xl font-bold text-zinc-900 mb-4">주간 시간표</h2>
        <div className="bg-white rounded-xl border border-zinc-200 overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-zinc-100">
                <th className="w-16 py-3 px-3 text-xs font-medium text-zinc-400 text-center">시간</th>
                {days.map((day) => (
                  <th key={day} className="py-3 px-2 text-xs font-medium text-zinc-400 text-center">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {hours.map((hour) => (
                <tr key={hour} className="border-b border-zinc-50">
                  <td className="py-4 px-3 text-xs text-zinc-400 text-center align-top">
                    {String(hour).padStart(2, "0")}:00
                  </td>
                  {days.map((_, dayIndex) => {
                    const course = timetableData.find(
                      (c) => c.day === dayIndex && hour >= c.startHour && hour < c.endHour
                    );
                    const isStart = course && hour === course.startHour;

                    if (course && !isStart) return <td key={dayIndex} className="px-1" />;

                    if (isStart) {
                      const span = course.endHour - course.startHour;
                      const isAttended = course.status === "출석 완료";
                      return (
                        <td key={dayIndex} rowSpan={span} className="px-1 py-1 align-top">
                          <div
                            className={`rounded-lg p-3 h-full ${
                              isAttended
                                ? "bg-[#4566A8]/20 border-l-3 border-[#4566A8]"
                                : "bg-rose-50 border-l-3 border-rose-300"
                            }`}
                          >
                            <p className="text-sm font-semibold text-zinc-900">{course.name}</p>
                            <p className="text-xs text-zinc-500 mt-0.5">{course.room}</p>
                            <span className={`inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-medium ${
                              isAttended
                                ? "bg-zinc-800 text-white"
                                : "bg-rose-500 text-white"
                            }`}>
                              {course.status}
                            </span>
                          </div>
                        </td>
                      );
                    }

                    return <td key={dayIndex} className="px-1" />;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
