import { useState, useEffect } from "react";
import { Play, StopCircle, Wifi, Clock, MapPin, Users, CheckCircle, AlertCircle, XCircle } from "lucide-react";

const todaySchedule = [
  { id: 1, name: "객체지향 프로그래밍", location: "제1공학관 209호", time: "09:00 - 10:50", status: "진행 중" as const },
  { id: 2, name: "알고리즘", location: "제1공학관 201호", time: "13:00 - 14:50", status: "진행 전" as const },
  { id: 3, name: "데이터베이스", location: "제1공학관 209호", time: "15:00 - 16:50", status: "진행 전" as const },
];

const warningStudents = [
  { name: "김철수", studentId: "20240101", absences: 3, course: "데이터베이스" },
  { name: "이영희", studentId: "20240102", absences: 2, course: "알고리즘" },
];

const pendingRequests = [
  { name: "박민수", course: "데이터베이스", date: "2026-03-10", reason: "병원 진료" },
  { name: "정수진", course: "알고리즘", date: "2026-03-11", reason: "가족 행사" },
];

export default function ProfessorHome() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
  };

  const currentCourse = todaySchedule.find((c) => c.status === "진행 중");

  const stats = {
    totalStudents: 126,
    avgAttendance: 89.5,
    pendingRequests: 3,
    todayClasses: todaySchedule.length,
  };

  return (
    <div className="space-y-6">
      {/* Time Display */}
      <div className="flex justify-end gap-6 sm:gap-8">
        <div className="text-right">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">LOCAL TIME</p>
          <p className="text-xl sm:text-2xl font-bold text-zinc-900">{formatTime(currentTime)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider">TODAY</p>
          <p className="text-xl sm:text-2xl font-bold text-zinc-900">{formatDate(currentTime)}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-zinc-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">총 수강생</span>
            <Users className="w-4 h-4 text-rose-400" />
          </div>
          <span className="text-3xl font-bold text-zinc-900">{stats.totalStudents}<span className="text-base font-medium text-zinc-400 ml-1">명</span></span>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">평균 출석률</span>
            <CheckCircle className="w-4 h-4 text-primary" />
          </div>
          <span className="text-3xl font-bold text-zinc-900">{stats.avgAttendance}%</span>
          <div className="w-full bg-zinc-100 rounded-full h-1.5 mt-2">
            <div className="h-full rounded-full bg-primary" style={{ width: `${stats.avgAttendance}%` }} />
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">공결 대기</span>
            <AlertCircle className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-3xl font-bold text-zinc-900">{stats.pendingRequests}<span className="text-base font-medium text-zinc-400 ml-1">건</span></span>
        </div>
        <div className="bg-zinc-900 rounded-xl p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-zinc-400">오늘 강의</span>
            <Clock className="w-4 h-4 text-primary" />
          </div>
          <span className="text-3xl font-bold text-white">{stats.todayClasses}<span className="text-base font-medium text-zinc-400 ml-1">개</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Class Control */}
        <div className="bg-zinc-50 rounded-2xl p-5 sm:p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900">{currentCourse?.name || "수업 없음"}</h1>
              <p className="text-sm text-zinc-400 mt-2 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                G207 | 09:00 AM ~ 10:50 AM
              </p>
            </div>
            <Wifi className="w-8 h-8 text-zinc-300" />
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-xs text-zinc-400 mb-2">
              <span>수업 진행률</span>
            </div>
            <div className="w-full bg-zinc-200 rounded-full h-2">
              <div className="h-full rounded-full bg-primary" style={{ width: "45%" }} />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-semibold py-4 rounded-xl hover:bg-primary-hover transition-colors text-sm">
              <Play className="w-5 h-5" /> 출석체크 시작
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 bg-white border border-zinc-200 text-zinc-700 font-semibold py-4 rounded-xl hover:bg-zinc-50 transition-colors text-sm">
              <StopCircle className="w-5 h-5" /> 강의 종료
            </button>
          </div>
        </div>

        {/* Today's Schedule */}
        <div>
          <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-zinc-400" /> 오늘의 강의 일정
          </h2>
          <div className="border-t-2 border-primary mb-4" />
          <div className="space-y-4">
            {todaySchedule.map((course) => (
              <div key={course.id} className="bg-white rounded-xl border border-zinc-200 p-5 flex items-center justify-between">
                <div>
                  <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-medium mb-2 ${
                    course.status === "진행 중"
                      ? "bg-primary/20 text-primary-dark"
                      : "bg-zinc-100 text-zinc-500"
                  }`}>
                    {course.status}
                  </span>
                  <h3 className="text-base font-bold text-zinc-900">{course.name}</h3>
                  <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {course.location} | {course.time}
                  </p>
                </div>
                <button className="border border-zinc-200 text-sm font-medium text-zinc-700 px-4 py-2 rounded-lg hover:bg-zinc-50 transition-colors shrink-0">
                  강의 정보 보기
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Warning Students & Pending Requests */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Warning Students */}
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-100 flex items-center gap-2">
            <XCircle className="w-4 h-4 text-rose-500" />
            <h2 className="text-base font-semibold text-zinc-900">출석 주의 학생</h2>
          </div>
          <div className="p-4 space-y-3">
            {warningStudents.map((student, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-rose-50 rounded-lg border border-rose-100">
                <div>
                  <p className="font-semibold text-zinc-900">{student.name}</p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500">
                    <span className="bg-white px-2 py-0.5 rounded border border-zinc-200">{student.studentId}</span>
                    <span>{student.course}</span>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-rose-600 bg-rose-100 px-2.5 py-1 rounded-md">
                  <XCircle className="w-3 h-3" /> 결석 {student.absences}회
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Absence Requests */}
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-100 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <h2 className="text-base font-semibold text-zinc-900">공결 대기</h2>
          </div>
          <div className="p-4 space-y-3">
            {pendingRequests.map((request, index) => (
              <div key={index} className="flex items-start justify-between p-4 bg-amber-50 rounded-lg border border-amber-100 hover:bg-amber-100/50 transition-colors cursor-pointer">
                <div>
                  <p className="font-semibold text-zinc-900">{request.name}</p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500">
                    <span className="bg-white px-2 py-0.5 rounded border border-zinc-200">{request.course}</span>
                    <span>{request.date}</span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">사유: {request.reason}</p>
                </div>
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
