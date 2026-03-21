import { useState } from "react";
import { User, Camera, Smartphone, Key, X, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export default function StudentProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("강신우");
  const [studentId] = useState("202110898");
  const [department] = useState("컴퓨터과학과");
  const [email] = useState("202110898@sangmyung.kr");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password modal state
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmNewPwd, setConfirmNewPwd] = useState("");
  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  const handleSave = () => {
    if (isEditing && !confirmPassword) {
      toast.error("정보 수정을 위해 비밀번호를 입력해주세요");
      return;
    }
    setIsEditing(false);
    setConfirmPassword("");
    toast.success("정보가 저장되었습니다");
  };

  const handleCancel = () => {
    setIsEditing(false);
    setConfirmPassword("");
  };

  const handleSubmitPasswordChange = () => {
    if (!currentPwd || !newPwd || !confirmNewPwd) {
      toast.error("모든 칸을 입력해주세요");
      return;
    }
    if (newPwd !== confirmNewPwd) {
      toast.error("새 비밀번호가 일치하지 않습니다");
      return;
    }
    toast.success("비밀번호가 변경되었습니다");
    setIsPasswordModalOpen(false);
    setCurrentPwd("");
    setNewPwd("");
    setConfirmNewPwd("");
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {/* Header */}
      <h1 className="text-3xl font-bold text-zinc-900">마이페이지</h1>

      {/* 기본 정보 관리 */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-zinc-900 flex items-center gap-2">
            <User className="w-4 h-4 text-zinc-400" /> 기본 정보 관리
          </h2>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="text-sm font-medium text-[#C5D83B] hover:text-[#a8ba2a] border border-[#C5D83B] px-3 py-1.5 rounded-lg hover:bg-[#C5D83B]/10 transition-colors"
            >
              정보 수정
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-zinc-500 mb-1 block">이름</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!isEditing}
              className={`w-full rounded-lg border border-zinc-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] ${
                !isEditing ? "bg-zinc-50 text-zinc-500 cursor-not-allowed" : "bg-white"
              }`}
            />
          </div>
          <div>
            <label className="text-sm text-zinc-500 mb-1 block">학번</label>
            <input
              value={studentId}
              disabled
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-500 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="text-sm text-zinc-500 mb-1 block">학과</label>
            <input
              value={department}
              disabled
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-500 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="text-sm text-zinc-500 mb-1 block">이메일</label>
            <input
              value={email}
              disabled
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-500 cursor-not-allowed"
            />
          </div>
        </div>

        {/* Edit mode: password confirmation */}
        {isEditing && (
          <div className="mt-5 pt-4 border-t border-zinc-100 space-y-4">
            <div>
              <label className="text-sm font-medium text-rose-500 mb-1 block flex items-center gap-1">
                <Key className="w-3.5 h-3.5" /> 정보 수정을 위해 현재 비밀번호를 입력해주세요
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="현재 비밀번호"
                className="w-full rounded-lg border border-zinc-200 p-3 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B]"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="flex-1 bg-zinc-900 text-white text-sm font-medium py-3 rounded-lg hover:bg-zinc-800"
              >
                저장하기
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 bg-white text-zinc-700 text-sm font-medium py-3 rounded-lg border border-zinc-200 hover:bg-zinc-50"
              >
                취소
              </button>
            </div>
          </div>
        )}

        {!isEditing && (
          <div className="flex items-center justify-between mt-5 pt-4 border-t border-zinc-100">
            <button
              onClick={() => setIsPasswordModalOpen(true)}
              className="text-sm text-[#C5D83B] hover:text-[#a8ba2a] font-medium underline underline-offset-2 flex items-center gap-1"
            >
              <Key className="w-3.5 h-3.5" /> 비밀번호변경
            </button>
            <button
              onClick={handleSave}
              className="bg-zinc-900 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-zinc-800"
            >
              정보 저장하기
            </button>
          </div>
        )}
      </div>

      {/* 얼굴 인식 데이터 관리 */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-1">얼굴 인식 데이터 관리</h2>
        <p className="text-sm text-zinc-400 mb-6">정확한 출석 체크를 위해 다양한 각도의 얼굴 데이터를 등록해주세요.</p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "정면 (Front)", icon: "face", imgUrl: "https://images.unsplash.com/photo-1619193597120-1d1edb42e34b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400" },
            { label: "왼쪽 30°", icon: "phone-left", imgUrl: "https://images.unsplash.com/photo-1618587068859-d9903ef41bb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400" },
            { label: "오른쪽 30°", icon: "phone-right", imgUrl: "https://images.unsplash.com/photo-1751421014692-f93c78275fe6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400" },
          ].map((item) => (
            <div key={item.label} className="bg-zinc-50 rounded-xl border border-zinc-200 overflow-hidden flex flex-col items-center">
              <div className="w-full aspect-square bg-zinc-100 flex items-center justify-center overflow-hidden">
                <img
                  src={item.imgUrl}
                  alt={item.label}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                    (e.target as HTMLImageElement).parentElement!.innerHTML = item.icon === "face"
                      ? '<span class="text-4xl">😐</span>'
                      : '<span class="text-zinc-400">📱</span>';
                  }}
                />
              </div>
              <span className="text-sm font-medium text-zinc-600 py-3">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="bg-[#C5D83B]/10 rounded-lg p-4 mb-4">
          <p className="text-sm text-zinc-700 flex items-start gap-2">
            <span className="shrink-0 mt-0.5">💡</span>
            얼굴 사진은 자동 출석 확인에 사용됩니다. 사진을 변경하려면 학과 사무실 또는 관리자에게 문의하세요.
          </p>
        </div>

        <button className="w-full bg-zinc-100 text-zinc-700 text-sm font-medium py-3 rounded-lg hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
          <Camera className="w-4 h-4" /> 사진 변경 요청하기
        </button>

        <p className="text-xs text-zinc-400 text-center mt-3">마지막 업데이트: 2026년 6월 25일</p>
      </div>

      {/* 서비스 탈퇴 */}
      <div className="text-right pb-8">
        <button className="text-xs text-zinc-400 hover:text-zinc-600 underline underline-offset-2">서비스탈퇴</button>
      </div>

      {/* Password Change Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/30 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-xl w-full max-w-md">
            <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-zinc-900 flex items-center gap-2">
                <Key className="w-5 h-5 text-zinc-400" /> 비밀번호 변경
              </h2>
              <button
                onClick={() => setIsPasswordModalOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-zinc-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-zinc-700 mb-1 block">현재 비밀번호</label>
                <div className="relative">
                  <input
                    type={showCurrentPwd ? "text" : "password"}
                    value={currentPwd}
                    onChange={(e) => setCurrentPwd(e.target.value)}
                    placeholder="현재 비밀번호를 입력하세요"
                    className="w-full rounded-lg border border-zinc-200 p-3 pr-10 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B]"
                  />
                  <button
                    onClick={() => setShowCurrentPwd(!showCurrentPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                  >
                    {showCurrentPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-zinc-700 mb-1 block">새 비밀번호</label>
                <div className="relative">
                  <input
                    type={showNewPwd ? "text" : "password"}
                    value={newPwd}
                    onChange={(e) => setNewPwd(e.target.value)}
                    placeholder="새 비밀번호를 입력하세요"
                    className="w-full rounded-lg border border-zinc-200 p-3 pr-10 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B]"
                  />
                  <button
                    onClick={() => setShowNewPwd(!showNewPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                  >
                    {showNewPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-zinc-700 mb-1 block">새 비밀번호 확인</label>
                <div className="relative">
                  <input
                    type={showConfirmPwd ? "text" : "password"}
                    value={confirmNewPwd}
                    onChange={(e) => setConfirmNewPwd(e.target.value)}
                    placeholder="새 비밀번호를 다시 입력하세요"
                    className="w-full rounded-lg border border-zinc-200 p-3 pr-10 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B]"
                  />
                  <button
                    onClick={() => setShowConfirmPwd(!showConfirmPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                  >
                    {showConfirmPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-zinc-100 flex justify-end gap-3">
              <button
                onClick={() => setIsPasswordModalOpen(false)}
                className="text-sm text-zinc-500 px-4 py-2 hover:text-zinc-700"
              >
                취소
              </button>
              <button
                onClick={handleSubmitPasswordChange}
                className="bg-zinc-900 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-zinc-800"
              >
                변경 적용
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
