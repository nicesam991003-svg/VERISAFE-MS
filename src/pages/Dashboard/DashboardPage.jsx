import { ShieldAlert, Leaf, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="premium-card p-6 bg-gradient-to-br from-white to-slate-50 border-t-4 border-t-blue-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">ISO 9001 현황</h3>
            <Target className="h-6 w-6 text-blue-500" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">82<span className="text-lg text-slate-500 font-medium">%</span></p>
          <p className="text-sm text-slate-500 mt-1">리스크 조치 완료율</p>
          <Link to="/iso-9001/risk-mapping" className="mt-4 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
            리스크 매핑 이동 <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="premium-card p-6 bg-gradient-to-br from-white to-slate-50 border-t-4 border-t-green-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">ISO 14001 현황</h3>
            <Leaf className="h-6 w-6 text-green-500" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">3<span className="text-lg text-slate-500 font-medium">건</span></p>
          <p className="text-sm text-slate-500 mt-1">유의성 평가 필요 항목</p>
          <Link to="/iso-14001/env-impact" className="mt-4 inline-flex items-center text-sm font-medium text-green-600 hover:text-green-800">
            환경영향 평가 이동 <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="premium-card p-6 bg-gradient-to-br from-white to-slate-50 border-t-4 border-t-red-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-800">ISO 45001 현황</h3>
            <ShieldAlert className="h-6 w-6 text-red-500" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">12<span className="text-lg text-slate-500 font-medium">건</span></p>
          <p className="text-sm text-slate-500 mt-1">High 리스크 잔여 항목</p>
          <Link to="/iso-45001/risk-matrix" className="mt-4 inline-flex items-center text-sm font-medium text-red-600 hover:text-red-800">
            위험성 매트릭스 이동 <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="premium-card p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4">최근 AI 생성 매트릭스 기록</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg border border-slate-100">
            <div>
              <p className="font-semibold text-slate-800">자동차 부품 제조 및 조립 공정</p>
              <p className="text-sm text-slate-500 mt-1">ISO 9001, 14001, 45001 통합본</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-600">방금 전</p>
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium mt-1">결과 보기</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}