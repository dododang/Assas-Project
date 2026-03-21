import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, Clock, AlertCircle, CheckCircle2, RefreshCw, AlertTriangle, Users, Calendar, Download, BarChart3 } from "lucide-react";
import { useProfessorCourses } from "../../hooks/useProfessorCourses";
import { toast } from "sonner";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

const spring = { type: "spring", stiffness: 100, damping: 20 };

// Mock Data
const MOCK_PROFILES = [
  "https://images.unsplash.com/photo-1574132190990-cfd62178bb1c?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1676083192960-2a4873858487?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1729821728833-e03c2b5d979b?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1704731267884-91c2a0f6c20e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1559722530-0562aef6306a?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1591218214141-45545921d2d9?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1634063182115-c9f71e2addf0?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1571423706737-c7146b6e4ad2?w=400&h=400&fit=crop",
];

const NAMES = ["김철수", "이영희", "박민수", "정수진", "최민호", "이지은", "강현우", "윤서연"];

type Status = "출석" | "지각" | "결석";

interface StudentState {
  id: string;
  name: string;
  studentId: string;
  profileImg: string;
  status: Status;
  retentionRate: number; // 0-100
  awayCount: number; // 자리비움 횟수
}

export default function ProfessorMonitoring() {
  const { courses, loading } = useProfessorCourses();
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

  const [students, setStudents] = useState<StudentState[]>([]);

  // Set default course
  useEffect(() => {
    if (courses.length > 0 && !selectedCourse) {
      setSelectedCourse(courses[0].name);
    }
  }, [courses, selectedCourse]);

  // Load post-class data
  useEffect(() => {
    if (!selectedCourse) return;

    // Simulate loading data for a past class
    const loadedStudents: StudentState[] = Array.from({ length: 8 }).map((_, i) => {
      // Create some random but realistic looking data
      let status: Status = "출석";
      let retentionRate = Math.floor(Math.random() * 20) + 80; // 80-100%
      let awayCount = Math.floor(Math.random() * 3);

      if (i === 4) {
        status = "지각";
        retentionRate = 75;
        awayCount = 1;
      } else if (i === 7) {
        status = "결석";
        retentionRate = 0;
        awayCount = 0;
      } else if (i === 2) {
        status = "결석";
        retentionRate = 45; // too low retention -> absent
        awayCount = 5;
      }

      return {
        id: `std-${i}`,
        name: NAMES[i],
        studentId: `20240${101 + i}`,
        profileImg: MOCK_PROFILES[i],
        status,
        retentionRate,
        awayCount,
      };
    });

    setStudents(loadedStudents);
  }, [selectedCourse, selectedDate]);

  if (loading) return (
    <div className="max-w-7xl mx-auto pb-10 space-y-6">
      <div className="space-y-2">
        <div className="h-8 w-48 bg-zinc-100 rounded-xl animate-pulse" />
        <div className="h-4 w-72 bg-zinc-100 rounded-lg animate-pulse" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-zinc-200 h-96 animate-pulse" />
        <div className="md:col-span-3 bg-white rounded-xl border border-zinc-200 h-96 animate-pulse" />
      </div>
    </div>
  );

  const presentCount = students.filter(s => s.status === "출석").length;
  const lateCount = students.filter(s => s.status === "지각").length;
  const absentCount = students.filter(s => s.status === "결석").length;
  const totalCount = students.length;

  const avgRetention = students.length > 0
    ? Math.round(students.reduce((acc, s) => acc + s.retentionRate, 0) / students.length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto pb-10 space-y-6">

      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">출결 데이터 조회</h1>
          <p className="text-sm text-zinc-400 mt-1">종료된 강의의 상세 출결 및 체류율 데이터를 확인하세요.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" strokeWidth={1.5} />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="rounded-xl border border-zinc-200 bg-white p-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] w-full sm:w-48"
            />
          </div>

          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" strokeWidth={1.5} />
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="rounded-xl border border-zinc-200 bg-white p-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] appearance-none cursor-pointer w-full sm:w-48"
            >
              {courses.map((course) => (
                <option key={course.id} value={course.name}>{course.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Left Column: Overview Stats */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-zinc-200  overflow-hidden">
             <div className="px-6 py-4 border-b border-zinc-100">
               <h2 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
                 <BarChart3 className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                 요약 보고서
               </h2>
             </div>

             <div className="p-5 space-y-5">
               <div>
                 <div className="text-xs text-zinc-400 font-medium">총 수강생</div>
                 <div className="text-3xl font-bold text-zinc-900 mt-1">{totalCount}<span className="text-base text-zinc-400 font-normal ml-0.5">명</span></div>
               </div>

               <div className="space-y-2">
                 <div className="flex justify-between items-center bg-[#C5D83B]/10 p-3 rounded-xl text-sm font-medium">
                   <span className="text-[#5a6b10]">출석</span>
                   <span className="text-[#5a6b10] font-semibold">{presentCount}명</span>
                 </div>
                 <div className="flex justify-between items-center bg-amber-50 p-3 rounded-xl text-sm font-medium">
                   <span className="text-amber-700">지각</span>
                   <span className="text-amber-800 font-semibold">{lateCount}명</span>
                 </div>
                 <div className="flex justify-between items-center bg-rose-50 p-3 rounded-xl text-sm font-medium">
                   <span className="text-rose-700">결석</span>
                   <span className="text-rose-800 font-semibold">{absentCount}명</span>
                 </div>
               </div>

               <div className="pt-4 border-t border-zinc-100">
                 <div className="text-xs text-zinc-400 font-medium mb-2">평균 체류율</div>
                 <div className="flex items-end gap-2 mb-2">
                   <div className="text-3xl font-bold text-zinc-900">{avgRetention}%</div>
                 </div>
                 <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                   <motion.div
                     className="h-full bg-[#C5D83B] rounded-full"
                     initial={{ width: 0 }}
                     animate={{ width: `${avgRetention}%` }}
                     transition={{ duration: 1, ease: "easeOut" }}
                   />
                 </div>
               </div>

               <button className="w-full bg-[#C5D83B] text-zinc-900 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#b8cb30] transition-colors flex items-center justify-center gap-2 mt-2">
                 <Download className="w-4 h-4" strokeWidth={1.5} />
                 CSV 내보내기
               </button>
             </div>
          </div>
        </div>

        {/* Right Column: Detailed List */}
        <div className="md:col-span-3">
          <div className="bg-white rounded-xl border border-zinc-200  overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                상세 출결 데이터
              </h2>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-50 text-zinc-500">
                {selectedDate}
              </span>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
                <AnimatePresence mode="popLayout">
                  {students.map((student, i) => (
                    <motion.div
                      key={student.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...spring, delay: i * 0.05 }}
                      className="bg-white rounded-xl border border-zinc-200  overflow-hidden hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.08)] transition-shadow flex flex-col"
                    >
                      {/* Card Header */}
                      <div className={`px-4 py-2.5 flex justify-between items-center ${
                        student.status === "출석" ? "bg-[#C5D83B]/10 border-b border-[#C5D83B]/30" :
                        student.status === "지각" ? "bg-amber-50 border-b border-amber-100" :
                        "bg-rose-50 border-b border-rose-100"
                      }`}>
                        <span className={`text-xs font-medium ${
                          student.status === "출석" ? "text-[#5a6b10]" :
                          student.status === "지각" ? "text-amber-700" :
                          "text-rose-700"
                        }`}>
                          {student.status}
                        </span>
                        {student.status === "출석" && <CheckCircle2 className="w-4 h-4 text-[#5a6b10]" strokeWidth={1.5} />}
                        {student.status === "지각" && <AlertCircle className="w-4 h-4 text-amber-500" strokeWidth={1.5} />}
                        {student.status === "결석" && <AlertTriangle className="w-4 h-4 text-rose-500" strokeWidth={1.5} />}
                      </div>

                      {/* Card Body */}
                      <div className="p-4 flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-100 shrink-0 ring-2 ring-zinc-100">
                            <ImageWithFallback
                              src={student.profileImg}
                              alt={student.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-zinc-900 text-base">{student.name}</h4>
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-100 text-zinc-500">{student.studentId}</span>
                          </div>
                        </div>

                        <div className="space-y-3 bg-zinc-50 rounded-xl p-3">
                          <div>
                            <div className="flex justify-between text-xs font-medium mb-1.5">
                              <span className="text-zinc-500">최종 체류율</span>
                              <span className={student.retentionRate < 75 ? "text-rose-600" : "text-zinc-700"}>{student.retentionRate}%</span>
                            </div>
                            <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  student.retentionRate >= 90 ? "bg-[#C5D83B]" :
                                  student.retentionRate >= 75 ? "bg-amber-500" :
                                  "bg-rose-500"
                                }`}
                                style={{ width: `${student.retentionRate}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex justify-between items-center text-xs font-medium border-t border-zinc-200 pt-2">
                            <span className="text-zinc-500">자리비움 감지</span>
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md ${student.awayCount > 3 ? "bg-rose-50 text-rose-700" : "bg-white text-zinc-600"}`}>
                              {student.awayCount}회
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
