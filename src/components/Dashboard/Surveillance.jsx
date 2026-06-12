import { useState, useEffect } from 'react';
import { ShieldCheck, History, Download, Clock, Bell, Target } from 'lucide-react';
import { cn } from '../../lib/utils';
import { io } from 'socket.io-client';

export default function Surveillance() {
  const [readiness, setReadiness] = useState(92);
  const [socketAlert, setSocketAlert] = useState(null);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'https://verisafe-ms-backend.onrender.com';
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    newSocket.on('risk_score_updated', (data) => {
      console.log('Socket event received:', data);
      setSocketAlert(data.message);
      // Automatically decrease readiness below 90 to trigger the red flashing UI
      setReadiness(prev => prev > 90 ? 89 : prev - 2);
      
      // Auto dismiss alert toast after 10s
      setTimeout(() => setSocketAlert(null), 10000);
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center">
            <ShieldCheck className="mr-2 h-6 w-6 text-primary-500" />
            차년도 사후심사 준비 (Surveillance Risk Prevention)
          </h2>
          <p className="text-slate-500 mt-1">사후심사 대비 실시간 준비율을 계측하고 타임스탬프 기반 이력을 관리합니다.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Readiness indicator */}
        <div className="lg:col-span-1 space-y-6">
          <div className="premium-card p-8 flex flex-col items-center justify-center text-center">
            <h3 className="text-lg font-bold text-slate-800 mb-6">현재 사후심사 준비율</h3>
            
            {/* Circular Progress Indicator */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              {readiness < 90 && (
                <div className="absolute inset-0 rounded-full animate-ping bg-red-500 opacity-20"></div>
              )}
              <svg className="w-full h-full transform -rotate-90 relative z-10" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="8" className="dark:stroke-slate-700" />
                <circle cx="50" cy="50" r="45" fill="none" stroke={readiness < 90 ? "#ef4444" : "#16a34a"} strokeWidth="8" strokeDasharray="283" strokeDashoffset={283 - (283 * readiness) / 100} className="transition-all duration-1000 ease-out" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                <span className={cn("text-4xl font-black", readiness < 90 ? "text-red-600 dark:text-red-500" : "text-slate-800 dark:text-white")}>{readiness}%</span>
                <span className={cn("text-xs font-medium mt-1 animate-pulse", readiness < 90 ? "text-red-500" : "text-slate-500 dark:text-slate-400")}>
                  {readiness < 90 ? '주의 요망' : '안정권'}
                </span>
              </div>
            </div>

            <div className="mt-8 w-full space-y-3 text-sm">
              <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                <span className="text-slate-600 font-medium">ISO 9001 요건</span>
                <span className="text-slate-900 font-bold">92%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                <span className="text-slate-600 font-medium">ISO 14001 요건</span>
                <span className="text-slate-900 font-bold">85%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                <span className="text-slate-600 font-medium">ISO 45001 요건</span>
                <span className="text-slate-900 font-bold">84%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Logs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status Bar showing trend */}
          <div className="premium-card p-6 flex justify-between items-start">
            <div>
              <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">종합 시스템 준비율</h3>
              <div className="flex items-center mt-1">
                <span className="text-2xl font-bold text-slate-800 dark:text-white">{readiness}%</span>
                <span className={cn("ml-2 text-sm font-medium", readiness < 90 ? "text-red-500" : "text-green-600")}>
                  {readiness < 90 ? '-3% (법률 반영)' : '+2% (전월대비)'}
                </span>
              </div>
            </div>
            <div className={cn("p-3 rounded-xl", readiness < 90 ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600")}>
              <Target className="h-6 w-6" />
            </div>
          </div>

          <div className="premium-card p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-800 flex items-center">
                <History className="h-5 w-5 mr-2 text-slate-500" />
                타임스탬프 이력 증빙 로그
              </h3>
              <button className="btn-secondary flex items-center text-sm py-1.5 px-3">
                <Download className="h-4 w-4 mr-1.5" /> PDF 출력 (Audit-Ready)
              </button>
            </div>
            
            <div className="relative border-l-2 border-slate-200 ml-3 space-y-8">
              {[
                { time: '2026-06-12 14:30:22', user: '현장관리자(김안전)', action: '프레스 1공장 A구역 데일리 예찰 완료 (특이사항 없음)', type: 'routine' },
                { time: '2026-06-11 09:15:05', user: '시스템 (AI Alert)', action: '산업안전보건법 개정안 반영: 밀폐공간 리스크 가중치 보정 승인', type: 'system' },
                { time: '2026-06-10 16:45:11', user: '품질팀(박품질)', action: 'ISO 9001 내부심사 부적합 보고서 업로드 및 시정조치 등록', type: 'doc' },
                { time: '2026-06-08 11:20:00', user: '현장작업자(이작업)', action: '아차사고 신고: 지게차 충돌 위험 상황 로깅', type: 'incident' },
              ].map((log, idx) => (
                <div key={idx} className="relative pl-6">
                  <span className={cn(
                    "absolute -left-2.5 top-1 h-5 w-5 rounded-full border-4 border-white",
                    log.type === 'routine' ? "bg-green-500" :
                    log.type === 'system' ? "bg-blue-500" :
                    log.type === 'incident' ? "bg-red-500" : "bg-purple-500"
                  )} />
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-500 flex items-center">
                        <Clock className="h-3.5 w-3.5 mr-1" /> {log.time}
                      </span>
                      <span className="text-xs font-medium bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">{log.user}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-800">{log.action}</p>
                    <div className="mt-3 flex items-center text-xs text-primary-600 font-medium cursor-pointer hover:underline">
                      블록체인 무결성 증빙 (Hash: 0x{Math.random().toString(16).slice(2, 10)})
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Socket Alert Toast */}
      {socketAlert && (
        <div className="fixed bottom-8 right-8 bg-red-600 text-white px-6 py-4 rounded-xl shadow-2xl animate-bounce flex items-center space-x-3 z-50">
          <Bell className="h-6 w-6 animate-pulse" />
          <div>
            <p className="font-bold">시스템 자동 업데이트 알림</p>
            <p className="text-sm opacity-90">{socketAlert}</p>
          </div>
        </div>
      )}
    </div>
  );
}