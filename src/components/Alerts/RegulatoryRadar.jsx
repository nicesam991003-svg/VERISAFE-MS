import { Bell, Scale, AlertCircle, ArrowUpCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function RegulatoryRadar() {
  const alerts = [
    { id: 1, source: '고용노동부', title: '산업안전보건법 시행규칙 개정안 입법예고', date: '2026.06.10', type: '법령 제/개정', impact: 'High', description: '밀폐공간 작업 시 환기 기준 강화 및 보호구 지급 규정 신설' },
    { id: 2, source: '환경부', title: '대기환경보전법 배출허용기준 상향 조치', date: '2026.06.05', type: '고시 변경', impact: 'Medium', description: '특정대기유해물질(VOCs) 배출허용기준 10% 강화' },
    { id: 3, source: '법제처', title: '중대재해처벌법 판례 업데이트', date: '2026.06.01', type: '판례/해석', impact: 'High', description: '도급인의 안전보건 확보 의무 위반 관련 대표이사 실형 선고 사례' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center">
            <Bell className="mr-2 h-6 w-6 text-primary-500" />
            Regulatory Live Alert Engine
          </h2>
          <p className="text-slate-500 mt-1">AI 법률 레이더가 공식 출처(법제처, 환경부 등)를 크롤링하여 법 개정을 감지합니다.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="premium-card p-6 bg-white flex flex-col md:flex-row gap-4 hover:border-primary-300 transition-colors cursor-pointer">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                  <Scale className="h-6 w-6 text-slate-600" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">{alert.source}</span>
                    <span className="text-xs text-slate-400 ml-2">{alert.date}</span>
                    <h3 className="text-lg font-bold text-slate-800 mt-2">{alert.title}</h3>
                  </div>
                  <span className={cn(
                    "px-2.5 py-1 text-xs font-bold rounded-full",
                    alert.impact === 'High' ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                  )}>
                    Impact: {alert.impact}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-2">{alert.description}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center text-sm font-medium text-orange-600">
                  <ArrowUpCircle className="h-4 w-4 mr-1.5" />
                  AI 분석: 관련 매트릭스의 심각도(S) 가중치 +1 보정 권고
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="premium-card p-6 bg-gradient-to-br from-slate-800 to-slate-900 text-white">
            <h3 className="text-lg font-bold flex items-center mb-4">
              <AlertCircle className="h-5 w-5 mr-2 text-primary-400" />
              자동 보정 시스템 (Auto-Weighting)
            </h3>
            <p className="text-sm text-slate-300 mb-6">법 개정에 따라 기존에 등록된 리스크 매트릭스의 위험도를 자동으로 재평가합니다.</p>
            
            <div className="space-y-4">
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">적용 대기 중인 보정안</span>
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">2건</span>
                </div>
                <button className="w-full mt-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium py-2 rounded transition-colors">
                  일괄 적용 및 매트릭스 업데이트
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}