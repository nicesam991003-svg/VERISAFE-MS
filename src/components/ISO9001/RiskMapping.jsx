import { Target, GitCommit, Search } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function RiskMapping() {
  const issues = [
    { id: 1, type: '외부', category: '법적/규제', description: '중대재해처벌법 강화', swot: 'Threat', process: '안전보건 관리 프로세스', risk: '경영책임자 처벌 리스크' },
    { id: 2, type: '내부', category: '인프라', description: '노후화된 프레스 설비', swot: 'Weakness', process: '생산 프로세스', risk: '설비 고장 및 산재 발생' },
    { id: 3, type: '외부', category: '시장', description: '친환경 제품 수요 증가', swot: 'Opportunity', process: '영업 및 R&D 프로세스', risk: '신규 매출 창출 기회' },
    { id: 4, type: '내부', category: '인적자원', description: '숙련된 기술자 보유', swot: 'Strength', process: '생산 프로세스', risk: '품질 불량률 감소 기회' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center">
            <Target className="mr-2 h-6 w-6 text-blue-500" />
            ISO 9001: 내/외부 이슈 및 리스크 매핑
          </h2>
          <p className="text-slate-500 mt-1">SWOT 분석과 연동하여 각 프로세스별 리스크 및 기회를 식별합니다.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center"><Search className="h-4 w-4 mr-2" /> 이슈 검색</button>
          <button className="btn-primary">신규 이슈 등록</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="premium-card p-5 bg-white border-l-4 border-blue-500">
            <h3 className="font-bold text-slate-800">S (강점)</h3>
            <p className="text-sm text-slate-500 mt-2">숙련된 인력, 안정적인 자금력</p>
          </div>
          <div className="premium-card p-5 bg-white border-l-4 border-red-500">
            <h3 className="font-bold text-slate-800">W (약점)</h3>
            <p className="text-sm text-slate-500 mt-2">노후 설비, IT 인프라 부족</p>
          </div>
          <div className="premium-card p-5 bg-white border-l-4 border-green-500">
            <h3 className="font-bold text-slate-800">O (기회)</h3>
            <p className="text-sm text-slate-500 mt-2">친환경 시장 확대, 정부 지원금</p>
          </div>
          <div className="premium-card p-5 bg-white border-l-4 border-orange-500">
            <h3 className="font-bold text-slate-800">T (위협)</h3>
            <p className="text-sm text-slate-500 mt-2">안전 환경 규제 강화, 원자재 가격 상승</p>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="premium-card overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-slate-800 flex items-center">
                <GitCommit className="h-5 w-5 mr-2 text-slate-500" />
                프로세스 연계 리스크 매핑
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white border-b border-slate-200 text-slate-600 text-sm">
                    <th className="p-4 font-semibold">구분</th>
                    <th className="p-4 font-semibold">이슈 설명</th>
                    <th className="p-4 font-semibold">SWOT</th>
                    <th className="p-4 font-semibold">관련 프로세스</th>
                    <th className="p-4 font-semibold">리스크 / 기회</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {issues.map((issue) => (
                    <tr key={issue.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        <span className={cn(
                          "px-2 py-1 text-xs font-semibold rounded",
                          issue.type === '내부' ? "bg-purple-100 text-purple-800" : "bg-teal-100 text-teal-800"
                        )}>
                          {issue.type}
                        </span>
                      </td>
                      <td className="p-4 text-slate-800 font-medium">{issue.description}</td>
                      <td className="p-4">
                        <span className={cn(
                          "px-2.5 py-1 text-xs font-bold rounded-full",
                          issue.swot === 'Strength' ? "bg-blue-100 text-blue-800" :
                          issue.swot === 'Weakness' ? "bg-red-100 text-red-800" :
                          issue.swot === 'Opportunity' ? "bg-green-100 text-green-800" :
                          "bg-orange-100 text-orange-800"
                        )}>
                          {issue.swot}
                        </span>
                      </td>
                      <td className="p-4 text-slate-600">{issue.process}</td>
                      <td className="p-4 font-medium text-slate-700">{issue.risk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}