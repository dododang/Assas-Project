import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Server,
  Wifi,
  WifiOff,
  Camera,
  RefreshCw,
  Settings,
  Terminal,
  Activity,
  AlertTriangle,
  PlaySquare,
  X,
  ShieldCheck,
  Search,
  Download,
} from "lucide-react";
import * as XLSX from "xlsx";
import { toast } from "sonner";
import Webcam from "react-webcam";

const spring = { type: "spring", stiffness: 100, damping: 20 };

// Mock Data for Devices
const MOCK_DEVICES = [
  {
    id: "pi-cam-001",
    room: "공학관 101호",
    ip: "192.168.1.101",
    mac: "b8:27:eb:xx:xx:01",
    status: "online",
    lastPing: "방금 전",
    uptime: "14일 2시간",
    version: "v2.0.4",
    fps: 30,
  },
  {
    id: "pi-cam-002",
    room: "공학관 102호",
    ip: "192.168.1.102",
    mac: "b8:27:eb:xx:xx:02",
    status: "online",
    lastPing: "방금 전",
    uptime: "5일 11시간",
    version: "v2.0.4",
    fps: 29,
  },
  {
    id: "pi-cam-003",
    room: "공학관 301호",
    ip: "192.168.1.103",
    mac: "b8:27:eb:xx:xx:03",
    status: "offline",
    lastPing: "2시간 전",
    uptime: "-",
    version: "v2.0.3",
    fps: 0,
  },
  {
    id: "pi-cam-004",
    room: "IT관 201호",
    ip: "192.168.1.104",
    mac: "b8:27:eb:xx:xx:04",
    status: "online",
    lastPing: "1초 전",
    uptime: "30일 5시간",
    version: "v2.0.4",
    fps: 30,
  },
  {
    id: "pi-cam-005",
    room: "IT관 301호",
    ip: "192.168.1.105",
    mac: "b8:27:eb:xx:xx:05",
    status: "warning",
    lastPing: "15초 전",
    uptime: "2일 1시간",
    version: "v2.0.4",
    fps: 12,
  },
];

export default function AdminDeviceManagement() {
  const [devices, setDevices] = useState(MOCK_DEVICES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDevice, setSelectedDevice] = useState<any>(null);
  const [isTestMode, setIsTestMode] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);

  const filteredDevices = devices.filter(
    (d) =>
      d.room.includes(searchQuery) ||
      d.id.includes(searchQuery) ||
      d.ip.includes(searchQuery),
  );

  const handleReboot = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    toast.info(`기기 재부팅 명령 전송됨: ${id}`);

    setDevices((prev) =>
      prev.map((d) => {
        if (d.id === id)
          return { ...d, status: "offline", lastPing: "재부팅 중..." };
        return d;
      }),
    );

    setTimeout(() => {
      setDevices((prev) =>
        prev.map((d) => {
          if (d.id === id)
            return {
              ...d,
              status: "online",
              lastPing: "방금 전",
              uptime: "0분",
              fps: 30,
            };
          return d;
        }),
      );
      toast.success(`기기 재부팅 완료: ${id}`);
    }, 3000);
  };

  const handleRunFaceTest = () => {
    setIsTestMode(true);
    setTestResult(null);
  };

  const simulateFaceRecognition = () => {
    setTestResult({ status: "scanning" });

    setTimeout(() => {
      setTestResult({
        status: "success",
        matched: 3,
        total: 5,
        latency: "142ms",
        confidence: "98.5%",
      });
      toast.success("얼굴 인식 테스트 완료");
    }, 2000);
  };

  const handleExportToExcel = () => {
    if (filteredDevices.length === 0) {
      toast.error("내보낼 장비 데이터가 없습니다.");
      return;
    }

    const exportData = filteredDevices.map((d) => ({
      "장비 ID": d.id,
      위치: d.room,
      상태:
        d.status === "online"
          ? "온라인"
          : d.status === "offline"
            ? "오프라인"
            : "경고",
      "IP 주소": d.ip,
      "MAC 주소": d.mac,
      "펌웨어 버전": d.version,
      "최근 응답": d.lastPing,
      "가동 시간": d.uptime,
      FPS: d.fps,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "장비 목록");
    XLSX.writeFile(workbook, "장비목록_내보내기.xlsx");

    toast.success("장비 목록이 엑셀로 다운로드되었습니다.");
  };

  const statusConfig = {
    online: {
      dot: "bg-[#C5D83B]",
      badge: "bg-[#C5D83B]/10 text-[#5a6b10]",
      label: "온라인",
    },
    offline: {
      dot: "bg-rose-500",
      badge: "bg-rose-50 text-rose-700",
      label: "오프라인",
    },
    warning: {
      dot: "bg-amber-500",
      badge: "bg-amber-50 text-amber-700",
      label: "경고",
    },
  } as const;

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
            장비 관리
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            실시간 연결 상태 모니터링 및 제어
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4 px-4 py-2 bg-white rounded-xl border border-zinc-200 ">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C5D83B]"></span>
              <span className="text-xs text-zinc-500">온라인</span>
              <span className="text-sm font-semibold text-zinc-900">
                {devices.filter((d) => d.status === "online").length}
              </span>
            </div>
            <div className="w-px h-4 bg-zinc-200"></div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              <span className="text-xs text-zinc-500">오프라인</span>
              <span className="text-sm font-semibold text-zinc-900">
                {devices.filter((d) => d.status === "offline").length}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Toolbar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.05 }}
        className="flex flex-col md:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
            strokeWidth={1.5}
          />
          <input
            type="text"
            placeholder="강의실, IP, 기기 ID 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-white p-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5D83B]/30 focus:border-[#C5D83B] transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExportToExcel}
            className="bg-white text-zinc-700 text-sm font-medium px-5 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" strokeWidth={1.5} /> 내보내기
          </button>
          <button className="bg-white text-zinc-700 text-sm font-medium px-5 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 transition-colors flex items-center gap-2">
            <RefreshCw className="w-4 h-4" strokeWidth={1.5} /> 전체 스캔
          </button>
        </div>
      </motion.div>

      {/* Device Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {filteredDevices.map((device, index) => {
            const status =
              statusConfig[device.status as keyof typeof statusConfig] ||
              statusConfig.offline;
            return (
              <motion.div
                key={device.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ ...spring, delay: index * 0.05 }}
                className={`bg-white rounded-xl border overflow-hidden cursor-pointer transition-all hover:shadow-sm flex flex-col h-full ${
                  selectedDevice?.id === device.id
                    ? "border-[#C5D83B] shadow-sm"
                    : "border-zinc-200 "
                }`}
                onClick={() => setSelectedDevice(device)}
              >
                {/* Card Header */}
                <div className="px-5 py-3.5 border-b border-zinc-100 flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    {device.status === "online" ? (
                      <Wifi
                        className="w-4 h-4 text-[#5a6b10]"
                        strokeWidth={1.5}
                      />
                    ) : device.status === "warning" ? (
                      <AlertTriangle
                        className="w-4 h-4 text-amber-500"
                        strokeWidth={1.5}
                      />
                    ) : (
                      <WifiOff
                        className="w-4 h-4 text-rose-500"
                        strokeWidth={1.5}
                      />
                    )}
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${status.badge}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${status.dot}`}
                      ></span>
                      {status.label}
                    </span>
                  </div>
                  <span className="text-xs text-zinc-400 font-mono">
                    {device.id}
                  </span>
                </div>

                {/* Card Body */}
                <div className="px-5 py-4 flex-1 flex flex-col gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 tracking-tight">
                      {device.room}
                    </h3>
                    <span className="text-xs text-zinc-400 font-mono mt-1 inline-block">
                      {device.ip}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-auto">
                    <div className="bg-zinc-50/80 rounded-xl px-3 py-2.5">
                      <span className="text-[10px] text-zinc-400 font-medium">
                        업타임
                      </span>
                      <p className="text-sm font-medium text-zinc-700 mt-0.5">
                        {device.uptime}
                      </p>
                    </div>
                    <div className="bg-zinc-50/80 rounded-xl px-3 py-2.5">
                      <span className="text-[10px] text-zinc-400 font-medium">
                        마지막 통신
                      </span>
                      <p className="text-sm font-medium text-zinc-700 mt-0.5">
                        {device.lastPing}
                      </p>
                    </div>
                    <div className="bg-zinc-50/80 rounded-xl px-3 py-2.5">
                      <span className="text-[10px] text-zinc-400 font-medium">
                        FPS
                      </span>
                      <p
                        className={`text-sm font-medium mt-0.5 ${device.fps < 15 && device.fps > 0 ? "text-rose-600" : "text-zinc-700"}`}
                      >
                        {device.fps > 0 ? `${device.fps} fps` : "N/A"}
                      </p>
                    </div>
                    <div className="bg-zinc-50/80 rounded-xl px-3 py-2.5">
                      <span className="text-[10px] text-zinc-400 font-medium">
                        버전
                      </span>
                      <p className="text-sm font-medium text-zinc-700 mt-0.5">
                        {device.version}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex border-t border-zinc-100">
                  <button
                    onClick={(e) => handleReboot(e, device.id)}
                    className="flex-1 py-3 text-sm font-medium text-zinc-600 flex items-center justify-center gap-1.5 hover:bg-rose-50 hover:text-rose-600 transition-colors border-r border-zinc-100"
                  >
                    <RefreshCw className="w-4 h-4" strokeWidth={1.5} /> 재부팅
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDevice(device);
                      handleRunFaceTest();
                    }}
                    disabled={device.status === "offline"}
                    className="flex-1 py-3 text-sm font-medium text-zinc-600 flex items-center justify-center gap-1.5 hover:bg-[#C5D83B]/10 hover:text-[#5a6b10] transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <Camera className="w-4 h-4" strokeWidth={1.5} /> 테스트
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredDevices.length === 0 && (
        <div className="bg-white rounded-xl border border-zinc-200 p-16 text-center">
          <AlertTriangle
            className="w-10 h-10 text-zinc-300 mx-auto mb-3"
            strokeWidth={1.5}
          />
          <p className="text-sm text-zinc-400">검색된 장비가 없습니다</p>
        </div>
      )}

      {/* Test Modal Overlay */}
      <AnimatePresence>
        {selectedDevice && isTestMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => {
              setIsTestMode(false);
              setSelectedDevice(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={spring}
              className="bg-white rounded-xl border border-zinc-200 shadow-2xl w-full max-w-4xl md:max-w-2xl lg:max-w-4xl flex flex-col overflow-hidden max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-zinc-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#C5D83B]/10 flex items-center justify-center">
                    <Terminal
                      className="w-4 h-4 text-[#5a6b10]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-zinc-900">
                      얼굴 인식 테스트
                    </h2>
                    <p className="text-xs text-zinc-400">
                      {selectedDevice.room} / {selectedDevice.ip}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsTestMode(false);
                    setSelectedDevice(null);
                  }}
                  className="w-8 h-8 rounded-lg flex items-center justify-center bg-zinc-50 text-zinc-500 hover:bg-zinc-100 transition-colors"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex flex-col md:flex-row overflow-y-auto">
                {/* Left: Camera Feed */}
                <div className="flex-1 border-b md:border-b-0 md:border-r border-zinc-100 p-5 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-zinc-700">
                      Live Feed
                    </span>
                    <span className="text-xs text-zinc-400 font-mono">
                      {selectedDevice.ip}
                    </span>
                  </div>

                  <div className="flex-1 bg-zinc-900 rounded-xl relative overflow-hidden flex items-center justify-center min-h-[300px]">
                    <Webcam
                      audio={false}
                      className={`w-full h-full object-cover rounded-xl ${testResult?.status === "scanning" ? "opacity-70" : "opacity-90"}`}
                    />

                    {/* Scanning Overlay */}
                    {testResult?.status === "scanning" && (
                      <div className="absolute inset-0 z-10 pointer-events-none rounded-xl">
                        <motion.div
                          animate={{ top: ["0%", "100%", "0%"] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="absolute left-0 right-0 h-0.5 bg-[#C5D83B] shadow-[0_0_8px_rgba(197,216,59,0.5)]"
                        />
                        <div className="absolute inset-0 bg-[#C5D83B]/5 flex items-center justify-center rounded-xl">
                          <span className="bg-zinc-900/80 text-[#5a6b10] px-4 py-2 rounded-lg text-sm font-medium backdrop-blur-sm animate-pulse">
                            분석 중...
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Result Overlay */}
                    {testResult?.status === "success" && (
                      <div className="absolute inset-0 pointer-events-none p-4 rounded-xl">
                        <div className="absolute top-[20%] left-[30%] w-[100px] h-[100px] border-2 border-[#C5D83B] rounded-lg bg-[#C5D83B]/10 flex flex-col">
                          <span className="bg-[#C5D83B] text-zinc-900 text-[10px] font-medium w-fit px-1.5 py-0.5 rounded-br-lg">
                            99%
                          </span>
                        </div>
                        <div className="absolute top-[40%] right-[20%] w-[120px] h-[120px] border-2 border-[#C5D83B] rounded-lg bg-[#C5D83B]/10 flex flex-col">
                          <span className="bg-[#C5D83B] text-zinc-900 text-[10px] font-medium w-fit px-1.5 py-0.5 rounded-br-lg">
                            97%
                          </span>
                        </div>
                        <div className="absolute bottom-[10%] left-[40%] w-[110px] h-[110px] border-2 border-rose-400 rounded-lg bg-rose-400/10 flex flex-col">
                          <span className="bg-rose-500 text-white text-[10px] font-medium w-fit px-1.5 py-0.5 rounded-br-lg">
                            미등록
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Controls & Logs */}
                <div className="w-full md:w-[300px] lg:w-[340px] shrink-0 flex flex-col">
                  <div className="px-5 py-4 border-b border-zinc-100">
                    <h3 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
                      <Settings
                        className="w-4 h-4 text-zinc-400"
                        strokeWidth={1.5}
                      />{" "}
                      테스트 제어
                    </h3>
                  </div>

                  <div className="p-5 space-y-4 flex-1">
                    <button
                      onClick={simulateFaceRecognition}
                      disabled={testResult?.status === "scanning"}
                      className="w-full bg-[#C5D83B] text-zinc-900 text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[#b8cb30] transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
                    >
                      {testResult?.status === "scanning" ? (
                        <RefreshCw
                          className="w-4 h-4 animate-spin"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <PlaySquare className="w-4 h-4" strokeWidth={1.5} />
                      )}
                      인식 모델 구동
                    </button>

                    {testResult?.status === "success" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={spring}
                        className="bg-zinc-50 rounded-xl p-4 space-y-2.5"
                      >
                        <div className="flex items-center gap-2 pb-2.5 border-b border-zinc-200">
                          <ShieldCheck
                            className="w-4 h-4 text-[#5a6b10]"
                            strokeWidth={1.5}
                          />
                          <span className="text-sm font-medium text-zinc-700">
                            테스트 결과
                          </span>
                        </div>
                        <div className="space-y-1.5 text-sm text-zinc-600">
                          <div className="flex justify-between">
                            <span>API 응답 시간</span>
                            <span className="font-medium text-zinc-900">
                              {testResult.latency}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>감지된 얼굴</span>
                            <span className="font-medium text-zinc-900">
                              {testResult.total}명
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>DB 매칭 성공</span>
                            <span className="font-medium text-zinc-900">
                              {testResult.matched}명
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>평균 신뢰도</span>
                            <span className="font-medium text-zinc-900">
                              {testResult.confidence}
                            </span>
                          </div>
                        </div>
                        <div className="pt-2 border-t border-zinc-200">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-[#C5D83B]/10 text-[#5a6b10]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C5D83B]"></span>
                            정상 작동
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <div className="p-5 border-t border-zinc-100 bg-zinc-50/50">
                    <p className="text-xs font-medium text-zinc-400 mb-2.5">
                      디바이스 정보
                    </p>
                    <ul className="text-sm space-y-1.5">
                      <li className="flex justify-between">
                        <span className="text-zinc-500">모델</span>{" "}
                        <span className="font-medium text-zinc-700">
                          Raspberry Pi 4B
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-zinc-500">해상도</span>{" "}
                        <span className="font-medium text-zinc-700">
                          1920x1080
                        </span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-zinc-500">MAC</span>{" "}
                        <span className="font-medium text-zinc-700 font-mono text-xs">
                          {selectedDevice.mac}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
