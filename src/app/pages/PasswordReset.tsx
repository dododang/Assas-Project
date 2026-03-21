import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Mail, KeyRound, Lock, ArrowLeft, ArrowRight, GraduationCap, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };
const TIMER_DURATION = 180; // 3분

type Step = 1 | 2 | 3 | 4;

export default function PasswordReset() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [expired, setExpired] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    setTimeLeft(TIMER_DURATION);
    setExpired(false);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          setExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clearTimer]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("인증번호가 이메일로 전송되었습니다.");
      setStep(2);
      setCode("");
      startTimer();
      setLoading(false);
    }, 800);
  };

  const handleResendCode = () => {
    setLoading(true);
    setTimeout(() => {
      toast.success("인증번호가 재전송되었습니다.");
      setCode("");
      startTimer();
      setLoading(false);
    }, 500);
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (expired) {
      toast.error("인증번호가 만료되었습니다. 재전송해 주세요.");
      return;
    }
    if (code.length !== 6) {
      toast.error("6자리 인증번호를 입력해 주세요.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      clearTimer();
      toast.success("인증이 완료되었습니다.");
      setStep(3);
      setLoading(false);
    }, 800);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error("비밀번호는 8자 이상이어야 합니다.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("비밀번호가 일치하지 않습니다.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      toast.success("비밀번호가 성공적으로 변경되었습니다.");
      setStep(4);
      setLoading(false);
    }, 800);
  };

  const stepTitles: Record<Step, { title: string; desc: string }> = {
    1: { title: "비밀번호 찾기", desc: "가입 시 등록한 이메일을 입력해 주세요" },
    2: { title: "인증번호 확인", desc: `${email}으로 전송된 인증번호를 입력해 주세요` },
    3: { title: "새 비밀번호 설정", desc: "새로운 비밀번호를 입력해 주세요" },
    4: { title: "변경 완료", desc: "비밀번호가 성공적으로 변경되었습니다" },
  };

  const currentStep = stepTitles[step];

  return (
    <div className="min-h-[100dvh] bg-[#C5D83B]/10 flex flex-col p-3 sm:p-6 md:p-8 lg:p-6 relative overflow-hidden">

      {/* Floating Shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#C5D83B]/20 border border-[#C5D83B]/30 backdrop-blur-sm animate-[float1_18s_ease-in-out_infinite]" />
        <div className="absolute bottom-[10%] -left-16 w-52 h-52 sm:w-72 sm:h-72 rounded-3xl bg-teal-300/15 border border-teal-200/25 backdrop-blur-sm rotate-12 animate-[float2_22s_ease-in-out_infinite]" />
        <div className="absolute top-[35%] left-[8%] w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-cyan-300/15 border border-cyan-200/20 backdrop-blur-sm animate-[float3_15s_ease-in-out_infinite]" />
        <div className="absolute top-[18%] left-[22%] w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#C5D83B]/10 border border-[#C5D83B]/20 animate-[float1_12s_ease-in-out_infinite_reverse]" />
        <div className="absolute bottom-[20%] right-[12%] w-36 h-36 sm:w-48 sm:h-48 rounded-full border-2 border-[#C5D83B]/20 animate-[float3_20s_ease-in-out_infinite]" />
        <div className="absolute top-[8%] left-[55%] w-20 h-20 sm:w-28 sm:h-28 rounded-xl bg-teal-200/10 border border-teal-200/20 backdrop-blur-sm -rotate-6 animate-[float2_16s_ease-in-out_infinite_reverse]" />
      </div>

      {/* Top-left Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring}
        className="flex items-center gap-2.5"
      >
        <div className="w-11 h-11 rounded-xl bg-[#C5D83B] flex items-center justify-center shadow-[0_8px_30px_-8px_rgba(197,216,59,0.35)]">
          <GraduationCap className="w-6 h-6 text-zinc-900" strokeWidth={1.5} />
        </div>
        <span className="text-xl font-bold tracking-tight text-zinc-900">ASaaS</span>
      </motion.div>

      {/* Centered Card */}
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.1 }}
          className="w-full max-w-[440px] sm:max-w-[460px] bg-white/70 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] border border-white/60 overflow-hidden"
        >
          <div className="px-6 sm:px-8 py-8 sm:py-10">

            {/* Step Indicator */}
            {step !== 4 && (
              <div className="flex items-center gap-2 mb-8">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                        s < step
                          ? "bg-[#C5D83B] text-zinc-900"
                          : s === step
                          ? "bg-[#C5D83B] text-zinc-900 shadow-[0_4px_12px_-2px_rgba(197,216,59,0.4)]"
                          : "bg-zinc-100 text-zinc-400"
                      }`}
                    >
                      {s < step ? (
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        s
                      )}
                    </div>
                    {s < 3 && (
                      <div className={`w-8 sm:w-12 h-0.5 rounded-full transition-all duration-300 ${s < step ? "bg-[#C5D83B]" : "bg-zinc-200"}`} />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Title */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="mb-8"
              >
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{currentStep.title}</h2>
                <p className="text-sm text-zinc-400 mt-1.5">{currentStep.desc}</p>
              </motion.div>
            </AnimatePresence>

            {/* Step Forms */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.form
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSendCode}
                  className="space-y-5"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-600">이메일</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300">
                        <Mail className="w-[18px] h-[18px]" strokeWidth={1.5} />
                      </div>
                      <input
                        type="email"
                        placeholder="example@university.ac.kr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-zinc-50/80 border border-zinc-200/80 rounded-xl py-3.5 pl-11 pr-4 text-zinc-900 placeholder:text-zinc-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                        required
                      />
                    </div>
                  </div>
                  <SubmitButton loading={loading} label="인증번호 전송" />
                </motion.form>
              )}

              {step === 2 && (
                <motion.form
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleVerifyCode}
                  className="space-y-5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-zinc-600">인증번호</label>
                      <span className={`text-sm font-mono font-semibold ${expired ? "text-rose-500" : timeLeft <= 30 ? "text-amber-500" : "text-[#5a6b10]"}`}>
                        {expired ? "만료됨" : formatTime(timeLeft)}
                      </span>
                    </div>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300">
                        <KeyRound className="w-[18px] h-[18px]" strokeWidth={1.5} />
                      </div>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="6자리 인증번호"
                        value={code}
                        onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                        disabled={expired}
                        className="w-full bg-zinc-50/80 border border-zinc-200/80 rounded-xl py-3.5 pl-11 pr-4 text-zinc-900 placeholder:text-zinc-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all tracking-[0.3em] text-center font-mono disabled:opacity-50"
                        required
                      />
                    </div>
                    {expired && (
                      <p className="text-xs text-rose-500">인증번호가 만료되었습니다. 재전송해 주세요.</p>
                    )}
                  </div>
                  {!expired && <SubmitButton loading={loading} label="인증 확인" />}
                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={loading}
                    className={`w-full text-sm transition-colors ${expired ? "font-medium text-[#5a6b10] hover:text-[#5a6b10]" : "text-zinc-400 hover:text-[#5a6b10]"}`}
                  >
                    인증번호 재전송
                  </button>
                </motion.form>
              )}

              {step === 3 && (
                <motion.form
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleResetPassword}
                  className="space-y-5"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-600">새 비밀번호</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300">
                        <Lock className="w-[18px] h-[18px]" strokeWidth={1.5} />
                      </div>
                      <input
                        type={showNew ? "text" : "password"}
                        placeholder="8자 이상 입력"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full bg-zinc-50/80 border border-zinc-200/80 rounded-xl py-3.5 pl-11 pr-12 text-zinc-900 placeholder:text-zinc-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowNew(!showNew)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 hover:text-zinc-500 transition-colors"
                      >
                        {showNew ? <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.5} /> : <Eye className="w-[18px] h-[18px]" strokeWidth={1.5} />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-600">비밀번호 확인</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300">
                        <Lock className="w-[18px] h-[18px]" strokeWidth={1.5} />
                      </div>
                      <input
                        type={showConfirm ? "text" : "password"}
                        placeholder="비밀번호를 다시 입력"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-zinc-50/80 border border-zinc-200/80 rounded-xl py-3.5 pl-11 pr-12 text-zinc-900 placeholder:text-zinc-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 hover:text-zinc-500 transition-colors"
                      >
                        {showConfirm ? <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.5} /> : <Eye className="w-[18px] h-[18px]" strokeWidth={1.5} />}
                      </button>
                    </div>
                    {confirmPassword && newPassword !== confirmPassword && (
                      <p className="text-xs text-rose-500 mt-1">비밀번호가 일치하지 않습니다</p>
                    )}
                  </div>

                  <SubmitButton loading={loading} label="비밀번호 변경" />
                </motion.form>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={spring}
                  className="flex flex-col items-center text-center py-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#C5D83B]/10 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-[#5a6b10]" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm text-zinc-500 mb-8">
                    새 비밀번호로 로그인해 주세요.
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate("/login")}
                    className="w-full py-3.5 rounded-xl font-semibold text-zinc-900 text-[15px] bg-[#C5D83B] hover:bg-[#b8cb30] shadow-[0_8px_30px_-8px_rgba(197,216,59,0.3)] transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    로그인으로 이동
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Back to Login */}
            {step !== 4 && (
              <div className="mt-8 pt-6 border-t border-zinc-100">
                <motion.button
                  whileHover={{ x: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate("/login")}
                  className="flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-[#5a6b10] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
                  로그인으로 돌아가기
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function SubmitButton({ loading, label }: { loading: boolean; label: string }) {
  return (
    <div className="pt-2">
      <motion.button
        type="submit"
        disabled={loading}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3.5 rounded-xl font-semibold text-zinc-900 text-[15px] bg-[#C5D83B] hover:bg-[#b8cb30] shadow-[0_8px_30px_-8px_rgba(197,216,59,0.3)] disabled:opacity-50 transition-all duration-200 flex items-center justify-center gap-2"
      >
        {loading ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
          />
        ) : (
          <>
            {label}
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </>
        )}
      </motion.button>
    </div>
  );
}
