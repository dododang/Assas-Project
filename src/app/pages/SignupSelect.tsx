import { useNavigate, Link } from "react-router";
import { motion } from "motion/react";
import { User, BookOpen, ArrowRight, GraduationCap, Camera, BarChart3 } from "lucide-react";

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

export default function SignupSelect() {
  const navigate = useNavigate();

  const roles = [
    {
      key: "student",
      label: "학생",
      desc: "얼굴 등록과 이메일 인증을 통해 출결 시스템에 등록합니다.",
      icon: User,
      features: [
        { icon: Camera, text: "얼굴 사진 등록 (정면, 좌측, 우측)" },
        { icon: BarChart3, text: "실시간 출결 현황 및 통계 확인" },
      ],
      color: {
        bg: "bg-primary/10",
        border: "border-primary",
        hoverBorder: "hover:border-primary",
        iconBg: "bg-primary/20",
        icon: "text-primary-dark",
        badge: "bg-primary",
        badgeText: "text-zinc-900",
        shadow: "hover:shadow-[0_8px_30px_-4px_rgba(197,216,59,0.15)]",
      },
      href: "/signup/student",
    },
    {
      key: "professor",
      label: "교수",
      desc: "출결 관리 대시보드와 AI 시스템을 설정합니다.",
      icon: BookOpen,
      features: [
        { icon: Camera, text: "AI 기반 실시간 출결 관리" },
        { icon: BarChart3, text: "강의별 출결 통계 및 분석" },
      ],
      color: {
        bg: "bg-rose-50",
        border: "border-rose-200",
        hoverBorder: "hover:border-rose-300",
        iconBg: "bg-rose-100",
        icon: "text-rose-600",
        badge: "bg-rose-600",
        badgeText: "text-white",
        shadow: "hover:shadow-[0_8px_30px_-4px_rgba(225,29,72,0.12)]",
      },
      href: "/signup/professor",
    },
  ];

  return (
    <div className="min-h-[100dvh] bg-primary/10 dark:bg-[#09090b] flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-[520px] sm:max-w-[600px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className="space-y-6"
        >
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-zinc-900" strokeWidth={1.5} />
              </div>
              <span className="text-lg font-bold tracking-tight text-zinc-900">ASaaS</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900">회원가입</h1>
            <p className="text-sm text-zinc-400 mt-1.5">가입 유형을 선택해 주세요</p>
          </div>

          {/* Role Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <motion.button
                  key={role.key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.1 + index * 0.08 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(role.href)}
                  className={`text-left bg-white rounded-xl border ${role.color.border} ${role.color.hoverBorder} ${role.color.shadow} p-6 transition-all duration-300 group`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${role.color.iconBg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${role.color.icon}`} strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${role.color.badge} ${role.color.badgeText} mb-0.5`}>
                        {role.label}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-500 leading-relaxed mb-5">
                    {role.desc}
                  </p>

                  <div className="space-y-2.5 mb-5">
                    {role.features.map((feat) => (
                      <div key={feat.text} className="flex items-center gap-2.5">
                        <div className={`w-6 h-6 rounded-md ${role.color.bg} flex items-center justify-center shrink-0`}>
                          <feat.icon className={`w-3 h-3 ${role.color.icon}`} strokeWidth={1.5} />
                        </div>
                        <span className="text-xs text-zinc-500">{feat.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className={`flex items-center gap-1.5 text-sm font-medium ${role.color.icon} group-hover:gap-2.5 transition-all`}>
                    가입하기
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Back to Login */}
          <div className="text-center">
            <Link to="/login" className="text-sm text-zinc-400 hover:text-primary-dark transition-colors">
              이미 계정이 있으신가요? 로그인
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
