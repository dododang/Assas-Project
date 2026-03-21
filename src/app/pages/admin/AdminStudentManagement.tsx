import { useState } from "react";
import { motion } from "motion/react";
import { Users, Plus, Search, Edit, Trash2, Download } from "lucide-react";
import * as XLSX from "xlsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import { toast } from "sonner";
import { Label } from "../../components/ui/label";

const spring = { type: "spring", stiffness: 100, damping: 20 };

const studentsData = [
  {
    id: 1,
    studentId: "20240101",
    name: "김철수",
    email: "kim@university.ac.kr",
    dept: "컴퓨터공학과",
    grade: 3,
  },
  {
    id: 2,
    studentId: "20240102",
    name: "이영희",
    email: "lee@university.ac.kr",
    dept: "컴퓨터공학과",
    grade: 3,
  },
  {
    id: 3,
    studentId: "20240103",
    name: "박민수",
    email: "park@university.ac.kr",
    dept: "전자공학과",
    grade: 2,
  },
  {
    id: 4,
    studentId: "20240104",
    name: "정수진",
    email: "jung@university.ac.kr",
    dept: "기계공학과",
    grade: 4,
  },
];

export default function AdminStudentManagement() {
  const [students, setStudents] = useState(studentsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<
    (typeof studentsData)[0] | null
  >(null);

  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState("");
  const [grade, setGrade] = useState("");

  const filteredStudents = students.filter(
    (s) =>
      s.name.includes(searchQuery) ||
      s.studentId.includes(searchQuery) ||
      s.email.includes(searchQuery) ||
      s.dept.includes(searchQuery),
  );

  const handleAdd = () => {
    if (!studentId || !name || !email || !dept || !grade) {
      toast.error("모든 필드를 입력해주세요");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      studentId,
      name,
      email,
      dept,
      grade: parseInt(grade),
    };

    setStudents([...students, newStudent]);
    toast.success("학생이 추가되었습니다");
    resetForm();
    setIsAddDialogOpen(false);
  };

  const handleEdit = (student: (typeof studentsData)[0]) => {
    setEditingStudent(student);
    setStudentId(student.studentId);
    setName(student.name);
    setEmail(student.email);
    setDept(student.dept);
    setGrade(student.grade.toString());
  };

  const handleUpdate = () => {
    if (!editingStudent) return;

    setStudents(
      students.map((s) =>
        s.id === editingStudent.id
          ? { ...s, studentId, name, email, dept, grade: parseInt(grade) }
          : s,
      ),
    );
    toast.success("학생 정보가 수정되었습니다");
    resetForm();
    setEditingStudent(null);
  };

  const handleDelete = (id: number) => {
    if (confirm("정말 삭제하시겠습니까?")) {
      setStudents(students.filter((s) => s.id !== id));
      toast.success("학생이 삭제되었습니다");
    }
  };

  const resetForm = () => {
    setStudentId("");
    setName("");
    setEmail("");
    setDept("");
    setGrade("");
  };

  const handleExportToExcel = () => {
    if (filteredStudents.length === 0) {
      toast.error("내보낼 데이터가 없습니다.");
      return;
    }

    const exportData = filteredStudents.map((s) => ({
      학번: s.studentId,
      이름: s.name,
      이메일: s.email,
      학과: s.dept,
      학년: s.grade,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "학생 목록");
    XLSX.writeFile(workbook, "학생목록_내보내기.xlsx");

    toast.success("엑셀 파일이 다운로드되었습니다.");
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900">
            학생 관리
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            전체 학생을 조회, 추가, 수정, 삭제할 수 있습니다
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportToExcel}
            className="bg-white text-zinc-700 text-sm font-medium px-5 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" strokeWidth={1.5} /> 엑셀 다운로드
          </button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <button className="bg-[#C5D83B] text-zinc-900 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#b8cb30] transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" strokeWidth={1.5} /> 학생 추가
              </button>
            </DialogTrigger>
            <DialogContent className="rounded-2xl border border-zinc-200 shadow-xl p-0 w-[calc(100%-2rem)] sm:max-w-md">
              <div className="px-6 py-4 border-b border-zinc-100 bg-white rounded-t-2xl">
                <DialogTitle className="text-lg font-semibold text-zinc-900">
                  새 학생 추가
                </DialogTitle>
                <DialogDescription className="text-sm text-zinc-400 mt-1">
                  학생 정보를 입력하세요
                </DialogDescription>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-zinc-700">
                    학번
                  </Label>
                  <input
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="20240101"
                    className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-zinc-700">
                    이름
                  </Label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동"
                    className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-zinc-700">
                    이메일
                  </Label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hong@university.ac.kr"
                    className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-zinc-700">
                    학과
                  </Label>
                  <input
                    value={dept}
                    onChange={(e) => setDept(e.target.value)}
                    placeholder="컴퓨터공학과"
                    className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-zinc-700">
                    학년
                  </Label>
                  <input
                    type="number"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    placeholder="3"
                    className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                  />
                </div>
                <button
                  onClick={handleAdd}
                  className="w-full bg-[#C5D83B] text-zinc-900 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#b8cb30] transition-colors mt-2"
                >
                  추가하기
                </button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.05 }}
        className="bg-white rounded-xl border border-zinc-200 p-4"
      >
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
            strokeWidth={1.5}
          />
          <input
            placeholder="이름, 학번, 이메일, 학과로 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-white p-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
          />
        </div>
      </motion.div>

      {/* Students Table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.1 }}
        className="bg-white rounded-xl border border-zinc-200 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
            <h2 className="text-sm font-semibold text-zinc-900">학생 목록</h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-50 text-zinc-700">
            {filteredStudents.length}명
          </span>
        </div>
        {/* Desktop Table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-left min-w-[650px]">
            <thead>
              <tr className="border-b border-zinc-100">
                <th className="text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3 bg-zinc-50/50">
                  학번
                </th>
                <th className="text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3 bg-zinc-50/50">
                  이름
                </th>
                <th className="text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3 bg-zinc-50/50">
                  이메일
                </th>
                <th className="text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3 bg-zinc-50/50">
                  학과
                </th>
                <th className="text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3 bg-zinc-50/50 text-center">
                  학년
                </th>
                <th className="text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3 bg-zinc-50/50 text-right">
                  관리
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="border-b border-zinc-50 hover:bg-zinc-50/50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-zinc-600 font-mono">
                    {student.studentId}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-zinc-900">
                    {student.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-600">
                    {student.email}
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-600">
                    {student.dept}
                  </td>
                  <td className="px-6 py-4 text-sm text-center">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-[#C5D83B]/10 text-[#5a6b10]">
                      {student.grade}학년
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex justify-end gap-1.5">
                      <Dialog
                        open={editingStudent?.id === student.id}
                        onOpenChange={(open) =>
                          !open && setEditingStudent(null)
                        }
                      >
                        <DialogTrigger asChild>
                          <button
                            onClick={() => handleEdit(student)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center bg-zinc-50 text-zinc-500 hover:bg-zinc-100 transition-colors"
                          >
                            <Edit className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </DialogTrigger>
                        <DialogContent className="rounded-2xl border border-zinc-200 shadow-xl p-0 w-[calc(100%-2rem)] sm:max-w-md">
                          <div className="px-6 py-4 border-b border-zinc-100 bg-white rounded-t-2xl">
                            <DialogTitle className="text-lg font-semibold text-zinc-900">
                              학생 정보 수정
                            </DialogTitle>
                          </div>
                          <div className="p-6 space-y-4">
                            <div className="space-y-1.5">
                              <Label className="text-sm font-medium text-zinc-700">
                                학번
                              </Label>
                              <input
                                value={studentId}
                                onChange={(e) => setStudentId(e.target.value)}
                                disabled
                                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm cursor-not-allowed opacity-60"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-sm font-medium text-zinc-700">
                                이름
                              </Label>
                              <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-sm font-medium text-zinc-700">
                                이메일
                              </Label>
                              <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-sm font-medium text-zinc-700">
                                학과
                              </Label>
                              <input
                                value={dept}
                                onChange={(e) => setDept(e.target.value)}
                                className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-sm font-medium text-zinc-700">
                                학년
                              </Label>
                              <input
                                type="number"
                                value={grade}
                                onChange={(e) => setGrade(e.target.value)}
                                className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                              />
                            </div>
                            <button
                              onClick={handleUpdate}
                              className="w-full bg-[#C5D83B] text-zinc-900 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#b8cb30] transition-colors mt-2"
                            >
                              수정하기
                            </button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <button
                        onClick={() => handleDelete(student.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-16 text-center text-sm text-zinc-400"
                  >
                    검색 결과가 없습니다
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="sm:hidden p-4 space-y-3">
          {filteredStudents.map((student, index) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.03 }}
              className="rounded-xl border border-zinc-200 p-4 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-900">
                    {student.name}
                  </p>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">
                    {student.studentId}
                  </p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <Dialog
                    open={editingStudent?.id === student.id}
                    onOpenChange={(open) => !open && setEditingStudent(null)}
                  >
                    <DialogTrigger asChild>
                      <button
                        onClick={() => handleEdit(student)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center bg-zinc-50 text-zinc-500 hover:bg-zinc-100 transition-colors"
                      >
                        <Edit className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="rounded-2xl border border-zinc-200 shadow-xl p-0 w-[calc(100%-2rem)] sm:max-w-md">
                      <div className="px-6 py-4 border-b border-zinc-100 bg-white rounded-t-2xl">
                        <DialogTitle className="text-lg font-semibold text-zinc-900">
                          학생 정보 수정
                        </DialogTitle>
                      </div>
                      <div className="p-6 space-y-4">
                        <div className="space-y-1.5">
                          <Label className="text-sm font-medium text-zinc-700">
                            학번
                          </Label>
                          <input
                            value={studentId}
                            onChange={(e) => setStudentId(e.target.value)}
                            disabled
                            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm cursor-not-allowed opacity-60"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-sm font-medium text-zinc-700">
                            이름
                          </Label>
                          <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-sm font-medium text-zinc-700">
                            이메일
                          </Label>
                          <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-sm font-medium text-zinc-700">
                            학과
                          </Label>
                          <input
                            value={dept}
                            onChange={(e) => setDept(e.target.value)}
                            className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-sm font-medium text-zinc-700">
                            학년
                          </Label>
                          <input
                            type="number"
                            value={grade}
                            onChange={(e) => setGrade(e.target.value)}
                            className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                          />
                        </div>
                        <button
                          onClick={handleUpdate}
                          className="w-full bg-[#C5D83B] text-zinc-900 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#b8cb30] transition-colors mt-2"
                        >
                          수정하기
                        </button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <button
                    onClick={() => handleDelete(student.id)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
              <p className="text-xs text-zinc-500 truncate">{student.email}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-500">{student.dept}</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-medium bg-[#C5D83B]/10 text-[#5a6b10]">
                  {student.grade}학년
                </span>
              </div>
            </motion.div>
          ))}
          {filteredStudents.length === 0 && (
            <p className="py-12 text-center text-sm text-zinc-400">
              검색 결과가 없습니다
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
