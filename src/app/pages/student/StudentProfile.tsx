import { useState, useRef } from "react";
import { User, Camera, Key, X, Eye, EyeOff, Upload, Trash2, CheckCircle } from "lucide-react";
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

  // Photo change request modal state
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [photoFiles, setPhotoFiles] = useState<{ front: string | null; left: string | null; right: string | null }>({ front: null, left: null, right: null });
  const [photoPwd, setPhotoPwd] = useState("");
  const [showPhotoPwd, setShowPhotoPwd] = useState(false);
  const fileRefs = { front: useRef<HTMLInputElement>(null), left: useRef<HTMLInputElement>(null), right: useRef<HTMLInputElement>(null) };

  const handlePhotoSelect = (key: "front" | "left" | "right", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { toast.error("파일 크기는 10MB 이하여야 합니다"); return; }
    const reader = new FileReader();
    reader.onload = () => setPhotoFiles((prev) => ({ ...prev, [key]: reader.result as string }));
    reader.readAsDataURL(file);
  };

  const handlePhotoSubmit = () => {
    if (!photoFiles.front || !photoFiles.left || !photoFiles.right) { toast.error("3장의 사진을 모두 등록해주세요"); return; }
    if (!photoPwd) { toast.error("비밀번호를 입력해주세요"); return; }
    toast.success("사진 변경 요청이 접수되었습니다. 관리자 승인 후 반영됩니다.");
    setIsPhotoModalOpen(false);
    setPhotoFiles({ front: null, left: null, right: null });
    setPhotoPwd("");
  };

  const closePhotoModal = () => {
    setIsPhotoModalOpen(false);
    setPhotoFiles({ front: null, left: null, right: null });
    setPhotoPwd("");
  };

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
              className="text-sm font-medium text-primary hover:text-primary-hover border border-primary px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors"
            >
              정보 수정
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-zinc-700 mb-1 block">이름</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!isEditing}
              className={`w-full rounded-lg border border-zinc-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${!isEditing ? "bg-zinc-50 text-zinc-500 cursor-not-allowed" : "bg-white"
                }`}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-zinc-700 mb-1 block">학번</label>
            <input
              value={studentId}
              disabled
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-500 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-zinc-700 mb-1 block">학과</label>
            <input
              value={department}
              disabled
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-500 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-zinc-700 mb-1 block">이메일</label>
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
                className="w-full rounded-lg border border-zinc-200 p-3 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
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
          <div className="mt-5 pt-4 border-t border-zinc-100">
            <button
              onClick={() => setIsPasswordModalOpen(true)}
              className="text-sm text-primary hover:text-primary-hover font-medium underline underline-offset-2 flex items-center gap-1"
            >
              <Key className="w-3.5 h-3.5" /> 비밀번호변경
            </button>
          </div>
        )}
      </div>

      {/* 얼굴 인식 데이터 관리 */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-1">얼굴 인식 데이터 관리</h2>
        <p className="text-sm text-zinc-400 mb-6">현재 등록된 얼굴 데이터입니다.</p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "정면", icon: "face", imgUrl: "/mypage/마이페이지 정면.png" },
            { label: "좌측", icon: "phone-left", imgUrl: "/mypage/마이페이지 좌측.png" },
            { label: "우측", icon: "phone-right", imgUrl: "/mypage/마이페이지 우측.png" },
          ].map((item) => (
            <div key={item.label} className="bg-zinc-50 rounded-xl border border-zinc-200 overflow-hidden flex flex-col items-center">
              <div className="w-full aspect-[3/4] bg-zinc-100 flex items-center justify-center overflow-hidden">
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

        <button
          onClick={() => setIsPhotoModalOpen(true)}
          className="w-full bg-zinc-100 text-zinc-700 text-sm font-medium py-3 rounded-lg hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
        >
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
                    className="w-full rounded-lg border border-zinc-200 p-3 pr-10 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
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
                    className="w-full rounded-lg border border-zinc-200 p-3 pr-10 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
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
                    className="w-full rounded-lg border border-zinc-200 p-3 pr-10 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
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
                변경
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Photo Change Request Modal */}
      {isPhotoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/30 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-xl w-full max-w-lg max-h-[90dvh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-zinc-900 flex items-center gap-2">
                <Camera className="w-5 h-5 text-zinc-400" /> 사진 변경 요청
              </h2>
              <button
                onClick={closePhotoModal}
                className="w-8 h-8 rounded-lg hover:bg-zinc-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <p className="text-sm text-zinc-500">새로 등록할 얼굴 사진 3장을 업로드해주세요. 관리자 승인 후 반영됩니다.</p>

              <div className="grid grid-cols-3 gap-3">
                {([
                  { key: "front" as const, label: "정면 (Front)" },
                  { key: "left" as const, label: "왼쪽 30°" },
                  { key: "right" as const, label: "오른쪽 30°" },
                ]).map((slot) => (
                  <div key={slot.key} className="flex flex-col items-center gap-2">
                    <div
                      onClick={() => fileRefs[slot.key].current?.click()}
                      className={`w-full aspect-[3/4] rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-colors ${
                        photoFiles[slot.key]
                          ? "border-primary bg-primary/5"
                          : "border-zinc-200 bg-zinc-50 hover:border-zinc-300 hover:bg-zinc-100"
                      }`}
                    >
                      {photoFiles[slot.key] ? (
                        <div className="relative w-full h-full group">
                          <img src={photoFiles[slot.key]!} alt={slot.label} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-zinc-900/0 group-hover:bg-zinc-900/40 transition-colors flex items-center justify-center">
                            <button
                              onClick={(e) => { e.stopPropagation(); setPhotoFiles((prev) => ({ ...prev, [slot.key]: null })); }}
                              className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full bg-white/90 flex items-center justify-center"
                            >
                              <Trash2 className="w-4 h-4 text-rose-500" />
                            </button>
                          </div>
                          <div className="absolute top-2 right-2">
                            <CheckCircle className="w-5 h-5 text-primary drop-shadow" />
                          </div>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-5 h-5 text-zinc-400 mb-1" />
                          <span className="text-xs text-zinc-400">업로드</span>
                        </>
                      )}
                    </div>
                    <input
                      ref={fileRefs[slot.key]}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoSelect(slot.key, e)}
                    />
                    <span className="text-xs font-medium text-zinc-600">{slot.label}</span>
                  </div>
                ))}
              </div>

              <div className="text-xs text-zinc-400 space-y-1">
                <p>- JPG, PNG 파일 (최대 10MB)</p>
                <p>- 밝은 조명에서 얼굴이 잘 보이도록 촬영해주세요</p>
              </div>

              <div className="pt-2 border-t border-zinc-100">
                <label className="text-sm font-medium text-zinc-700 mb-1 block flex items-center gap-1">
                  <Key className="w-3.5 h-3.5" /> 본인 확인을 위해 비밀번호를 입력해주세요
                </label>
                <div className="relative">
                  <input
                    type={showPhotoPwd ? "text" : "password"}
                    value={photoPwd}
                    onChange={(e) => setPhotoPwd(e.target.value)}
                    placeholder="현재 비밀번호"
                    className="w-full rounded-lg border border-zinc-200 p-3 pr-10 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                  <button
                    onClick={() => setShowPhotoPwd(!showPhotoPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                  >
                    {showPhotoPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-zinc-100 flex justify-end gap-3">
              <button
                onClick={closePhotoModal}
                className="text-sm text-zinc-500 px-4 py-2 hover:text-zinc-700"
              >
                취소
              </button>
              <button
                onClick={handlePhotoSubmit}
                className="bg-zinc-900 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-zinc-800 flex items-center gap-2"
              >
                <Camera className="w-4 h-4" /> 변경 요청
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
