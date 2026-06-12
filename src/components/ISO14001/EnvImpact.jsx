import { Leaf, AlertTriangle, CheckCircle, Search } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function EnvImpact() {
  const impacts = [
    { id: 1, process: '도장 공정', aspect: 'VOCs 배출', condition: '정상', score: 85, isSignificant: true, status: '관리중' },
    { id: 2, process: '세정 공정', aspect: '폐수 발생', condition: '비정상', score: 92, isSignificant: true, status: '개선필요' },
    { id: 3, process: '조립 공정', aspect: '폐기물(고철) 발생', condition: '정상', score: 45, isSignificant: false, status: '양호' },
    { id: 4, process: '화학물질 보관', aspect: '유해화학물질 누출', condition: '비상', score: 95, isSignificant: true, status: '긴급' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center">
            <Leaf className="mr-2 h-6 w-6 text-green-500" />
            ISO 14001: 환경측면 및 영향 유의성 평가
          </h2>
          <p className="text-slate-500 mt-1">정상/비정상/비상 시나리오별 유의성 평가 알고리즘을 적용합니다.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary flex items-center"><Search className="h-4 w-4 mr-2" /> 평가 항목 검색</button>
          <button className="btn-primary">신규 평가 등록</button>
        </div>
      </div>

      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-sm">
                <th className="p-4 font-semibold">공정/활동</th>
                <th className="p-4 font-semibold">환경 측면</th>
                <th className="p-4 font-semibold">운전 조건</th>
                <th className="p-4 font-semibold text-center">유의성 점수</th>
                <th className="p-4 font-semibold text-center">유의환경측면</th>
                <th className="p-4 font-semibold">관리 상태</th>
                <th className="p-4 font-semibold text-right">액션</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {impacts.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 text-slate-800 font-medium">{item.process}</td>
                  <td className="p-4 text-slate-600">{item.aspect}</td>
                  <td className="p-4">
                    <span className={cn(
                      "px-2.5 py-1 text-xs font-medium rounded-full",
                      item.condition === '정상' ? "bg-blue-100 text-blue-800" :
                      item.condition === '비정상' ? "bg-orange-100 text-orange-800" :
                      "bg-red-100 text-red-800"
                    )}>
                      {item.condition}
                    </span>
                  </td>
                  <td className="p-4 text-center font-bold text-slate-700">
                    <span className={cn(item.score >= 80 ? "text-red-600" : "text-slate-700")}>{item.score}</span>
                  </td>
                  <td className="p-4 text-center">
                    {item.isSignificant ? (
                      <AlertTriangle className="h-5 w-5 text-red-500 mx-auto" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                    )}
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      "text-sm font-semibold flex items-center",
                      item.status === '양호' ? "text-green-600" :
                      item.status === '관리중' ? "text-blue-600" :
                      item.status === '개선필요' ? "text-orange-600" : "text-red-600"
                    )}>
                      <span className={cn("w-2 h-2 rounded-full mr-2", 
                        item.status === '양호' ? "bg-green-600" :
                        item.status === '관리중' ? "bg-blue-600" :
                        item.status === '개선필요' ? "bg-orange-600" : "bg-red-600"
                      )}></span>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-sm font-medium text-primary-600 hover:text-primary-800 transition-colors">
                      상세 보기
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}