import { useState } from 'react';
import { ShieldAlert, Info, Download, FileSpreadsheet } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function RiskMatrix() {
  const [matrixType, setMatrixType] = useState('5x5'); // '3x3' or '5x5'

  const matrix5x5 = [
    [5, 10, 15, 20, 25],
    [4, 8, 12, 16, 20],
    [3, 6, 9, 12, 15],
    [2, 4, 6, 8, 10],
    [1, 2, 3, 4, 5],
  ];

  const getRiskLevel = (score) => {
    if (score >= 15) return { label: 'High', color: 'bg-red-500 text-white' };
    if (score >= 8) return { label: 'Medium', color: 'bg-yellow-400 text-slate-900' };
    return { label: 'Low', color: 'bg-green-500 text-white' };
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center">
            <ShieldAlert className="mr-2 h-6 w-6 text-red-500" />
            ISO 45001: 위험성 추정 매트릭스
          </h2>
          <p className="text-slate-500 mt-1">발생가능성(P)과 심각성(S)을 기반으로 위험성을 산정하고 잔여 위험을 추적합니다.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex bg-slate-200 dark:bg-slate-700 p-1 rounded-lg">
            <button 
              className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-colors", matrixType === '3x3' ? "bg-white dark:bg-slate-600 shadow-sm text-slate-800 dark:text-white" : "text-slate-500 dark:text-slate-300 hover:text-slate-700 dark:hover:text-slate-100")}
              onClick={() => setMatrixType('3x3')}
            >
              3x3
            </button>
            <button 
              className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-colors", matrixType === '5x5' ? "bg-white dark:bg-slate-600 shadow-sm text-slate-800 dark:text-white" : "text-slate-500 dark:text-slate-300 hover:text-slate-700 dark:hover:text-slate-100")}
              onClick={() => setMatrixType('5x5')}
            >
              5x5
            </button>
          </div>
          <div className="flex space-x-2">
            <button className="btn-secondary flex items-center text-sm py-1.5 px-3">
              <FileSpreadsheet className="h-4 w-4 mr-1.5" /> 엑셀 다운로드
            </button>
            <button className="btn-secondary flex items-center text-sm py-1.5 px-3">
              <Download className="h-4 w-4 mr-1.5" /> PDF 리포트
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="premium-card p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">잔여 위험성 (Residual Risk)</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-slate-800">프레스 기계 끼임</h4>
                    <p className="text-xs text-slate-500 mt-1">초기 위험도: 20 (High)</p>
                  </div>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded">
                    잔여: 8 (Med)
                  </span>
                </div>
                <div className="mt-3 text-sm text-slate-600 bg-white p-2 rounded border border-slate-200">
                  <span className="font-medium text-slate-800">조치:</span> 양수 조작식 방호장치 설치 완료
                </div>
              </div>
              
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-slate-800">유해화학물질 누출</h4>
                    <p className="text-xs text-slate-500 mt-1">초기 위험도: 16 (High)</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded">
                    잔여: 4 (Low)
                  </span>
                </div>
                <div className="mt-3 text-sm text-slate-600 bg-white p-2 rounded border border-slate-200">
                  <span className="font-medium text-slate-800">조치:</span> 국소배기장치 설치 및 밀폐형 용기 교체
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="premium-card p-6 overflow-x-auto">
            <div className="min-w-[500px]">
              <div className="flex mb-4 items-center text-slate-500 font-medium">
                <Info className="h-4 w-4 mr-2" />
                <span>심각성 (Severity) &rarr;</span>
              </div>
              
              <div className="flex">
                <div className="flex flex-col justify-center mr-4 text-slate-500 font-medium transform -rotate-180" style={{ writingMode: 'vertical-rl' }}>
                  <span>&larr; 발생가능성 (Probability)</span>
                </div>
                
                <div className="flex-1 grid grid-cols-5 gap-2">
                  {matrix5x5.map((row, rowIndex) => (
                    row.map((score, colIndex) => {
                      const level = getRiskLevel(score);
                      return (
                        <div 
                          key={`${rowIndex}-${colIndex}`}
                          className={cn(
                            "aspect-square flex flex-col items-center justify-center rounded-lg shadow-sm border transition-transform hover:scale-105 cursor-pointer",
                            level.color,
                            score >= 15 ? "border-red-600" : score >= 8 ? "border-yellow-500" : "border-green-600"
                          )}
                        >
                          <span className="text-2xl font-bold">{score}</span>
                          <span className="text-xs font-medium mt-1 opacity-90">{level.label}</span>
                        </div>
                      );
                    })
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}