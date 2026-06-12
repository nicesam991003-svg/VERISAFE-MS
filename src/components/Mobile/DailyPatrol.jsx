import { useState } from 'react';
import { Activity, Camera, MapPin, Send, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function DailyPatrol() {
  const [patrolType, setPatrolType] = useState('routine'); // 'routine' or 'incident'

  return (
    <div className="max-w-md mx-auto bg-slate-100 min-h-[800px] shadow-2xl rounded-3xl overflow-hidden border-8 border-slate-800 relative animate-fade-in">
      {/* Mobile Status Bar Simulation */}
      <div className="bg-slate-800 text-white px-6 pt-2 pb-2 flex justify-between text-xs font-medium">
        <span>09:41</span>
        <div className="flex space-x-2">
          <span>5G</span>
          <span>100%</span>
        </div>
      </div>

      {/* App Header */}
      <div className="bg-primary-600 text-white p-6 pt-8 pb-12 rounded-b-3xl shadow-md relative z-10">
        <h2 className="text-2xl font-bold flex items-center">
          <Activity className="mr-2 h-6 w-6" />
          데일리 예찰
        </h2>
        <p className="text-primary-100 text-sm mt-1">현장 일일 점검 및 아차사고 보고</p>
      </div>

      {/* Main Content Area - Overlapping Header */}
      <div className="px-4 -mt-8 relative z-20 space-y-4 pb-20">
        
        {/* Toggle Buttons */}
        <div className="flex bg-white rounded-xl shadow-sm p-1">
          <button 
            className={cn("flex-1 py-3 text-sm font-bold rounded-lg transition-colors", patrolType === 'routine' ? "bg-primary-50 text-primary-700" : "text-slate-500")}
            onClick={() => setPatrolType('routine')}
          >
            일일 현장 점검
          </button>
          <button 
            className={cn("flex-1 py-3 text-sm font-bold rounded-lg transition-colors", patrolType === 'incident' ? "bg-red-50 text-red-700" : "text-slate-500")}
            onClick={() => setPatrolType('incident')}
          >
            아차사고 (Near-miss)
          </button>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-5 border border-slate-100">
          
          {patrolType === 'routine' ? (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">점검 구역</label>
                <div className="relative">
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 appearance-none focus:ring-2 focus:ring-primary-500 outline-none text-slate-700">
                    <option>프레스 1공장 A구역</option>
                    <option>도장 2공장</option>
                    <option>자재 창고</option>
                  </select>
                  <MapPin className="absolute right-4 top-3.5 h-5 w-5 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">체크리스트 (ISO 45001 기반)</label>
                <div className="space-y-3">
                  {['안전보호구 착용 상태 양호', '통로 및 작업장 정리정돈', '유해화학물질 밀폐 보관'].map((item, idx) => (
                    <label key={idx} className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <input type="checkbox" className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500 border-slate-300" defaultChecked={idx === 0} />
                      <span className="ml-3 text-sm text-slate-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="bg-red-50 text-red-800 p-3 rounded-xl flex items-start text-sm">
                <AlertTriangle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5 text-red-500" />
                <span>아차사고는 재해로 이어지지 않았지만, 인적/물적 피해가 발생할 뻔한 사고를 의미합니다.</span>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">발생 위치</label>
                <div className="relative">
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-10 focus:ring-2 focus:ring-red-500 outline-none text-slate-700" placeholder="예: 조립라인 3번 컨베이어 벨트 앞" />
                  <MapPin className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">상황 설명</label>
                <textarea rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none text-slate-700 resize-none" placeholder="어떤 위험 상황이 발생할 뻔 했나요?"></textarea>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">사진 첨부 (옵션)</label>
            <div className="border-2 border-dashed border-slate-300 rounded-xl h-32 flex flex-col items-center justify-center bg-slate-50 text-slate-500 cursor-pointer hover:bg-slate-100 transition-colors">
              <Camera className="h-8 w-8 mb-2 text-slate-400" />
              <span className="text-sm font-medium">카메라로 촬영하거나 앨범에서 선택</span>
            </div>
          </div>

          <button className={cn("w-full py-4 rounded-xl text-white font-bold flex items-center justify-center text-lg shadow-md transition-transform active:scale-95", patrolType === 'routine' ? "bg-primary-600 hover:bg-primary-700" : "bg-red-600 hover:bg-red-700")}>
            <Send className="mr-2 h-5 w-5" /> 보고서 제출
          </button>
        </div>
      </div>
    </div>
  );
}