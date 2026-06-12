import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { aiService } from '../../services/aiService';
import { useStore } from '../../store/useStore';
import { Shield, Settings, Leaf, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { sandboxToken } = useStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    scope: { iso9001: true, iso14001: false, iso45001: true },
    industry: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('');
  const [result, setResult] = useState(null);

  const loadingSequence = [
    "AI가 업종별 위해요인을 분석 중입니다...",
    "법률 데이터베이스와 ISO 표준을 매핑 중입니다...",
    "유의성 평가 기준을 산정하고 있습니다...",
    "최종 리스크 매트릭스를 구성 중입니다..."
  ];

  useEffect(() => {
    let interval;
    if (isLoading) {
      let step = 0;
      setLoadingText(loadingSequence[0]);
      interval = setInterval(() => {
        step = (step + 1) % loadingSequence.length;
        setLoadingText(loadingSequence[step]);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleScopeToggle = (key) => {
    setFormData(prev => ({
      ...prev,
      scope: { ...prev.scope, [key]: !prev.scope[key] }
    }));
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const activeScopes = Object.keys(formData.scope)
        .filter(k => formData.scope[k])
        .join(', ');
      
      const matrix = await aiService.generateMatrix(activeScopes, formData.industry, sandboxToken);
      setResult(matrix);
      setStep(3); // Result view
    } catch (error) {
      console.error('Matrix generation failed', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">VERISAFE MS 초기 설정</h2>
          <p className="mt-2 text-lg text-slate-600">3단계 마법사로 빠르고 정확하게 리스크 매트릭스를 구성하세요.</p>
        </div>

        {/* Steps Indicator */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4">
            <div className={cn("flex items-center justify-center w-10 h-10 rounded-full font-bold", step >= 1 ? "bg-primary-600 text-white shadow-md" : "bg-slate-200 text-slate-500")}>1</div>
            <div className={cn("w-16 h-1 rounded-full", step >= 2 ? "bg-primary-500" : "bg-slate-200")} />
            <div className={cn("flex items-center justify-center w-10 h-10 rounded-full font-bold", step >= 2 ? "bg-primary-600 text-white shadow-md" : "bg-slate-200 text-slate-500")}>2</div>
            <div className={cn("w-16 h-1 rounded-full", step >= 3 ? "bg-primary-500" : "bg-slate-200")} />
            <div className={cn("flex items-center justify-center w-10 h-10 rounded-full font-bold", step >= 3 ? "bg-primary-600 text-white shadow-md" : "bg-slate-200 text-slate-500")}>3</div>
          </div>
        </div>

        <div className="premium-card p-8 bg-white glass-panel animate-slide-up">
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-xl font-bold text-slate-900">적용범위(Scope) 선택</h3>
                <p className="text-sm text-slate-500 mt-1">도입하고자 하는 ISO 표준을 선택해주세요.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: 'iso9001', title: 'ISO 9001', desc: '품질경영시스템', icon: Settings },
                  { id: 'iso14001', title: 'ISO 14001', desc: '환경경영시스템', icon: Leaf },
                  { id: 'iso45001', title: 'ISO 45001', desc: '안전보건경영시스템', icon: Shield },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = formData.scope[item.id];
                  return (
                    <div 
                      key={item.id}
                      onClick={() => handleScopeToggle(item.id)}
                      className={cn(
                        "relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-200",
                        isActive ? "border-primary-500 bg-primary-50/50 shadow-md transform -translate-y-1" : "border-slate-200 hover:border-primary-300 hover:bg-slate-50"
                      )}
                    >
                      <div className="flex justify-between items-start">
                        <Icon className={cn("h-8 w-8 mb-4", isActive ? "text-primary-600" : "text-slate-400")} />
                        {isActive && <CheckCircle className="h-5 w-5 text-primary-500" />}
                      </div>
                      <h4 className="text-lg font-semibold text-slate-900">{item.title}</h4>
                      <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                    </div>
                  )
                })}
              </div>
              <div className="flex justify-end pt-4">
                <button 
                  onClick={() => setStep(2)}
                  className="btn-primary flex items-center"
                >
                  다음 단계 <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
               <div>
                <h3 className="text-xl font-bold text-slate-900">업종 및 제품/서비스 입력</h3>
                <p className="text-sm text-slate-500 mt-1">AI가 적합한 리스크 요인을 도출할 수 있도록 비즈니스를 한 줄로 설명해주세요.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  업종 / 제품 및 서비스 설명
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-slate-50/50 resize-none text-slate-900 text-base"
                  placeholder="예: 자동차 부품 제조 및 조립 공정"
                  value={formData.industry}
                  onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
                />
              </div>
              <div className="flex justify-between pt-4">
                <button 
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                >
                  이전
                </button>
                <button 
                  onClick={handleGenerate}
                  disabled={isLoading || !formData.industry.trim()}
                  className={cn("btn-primary flex items-center min-w-[200px] justify-center", (isLoading || !formData.industry.trim()) && "opacity-50 cursor-not-allowed")}
                >
                  {isLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> <span className="animate-pulse">{loadingText}</span></>
                  ) : (
                    <>매트릭스 생성 <ArrowRight className="ml-2 h-4 w-4" /></>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 3 && result && (
            <div className="space-y-8 animate-fade-in">
               <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">기초 매트릭스 완성!</h3>
                <p className="text-slate-500 mt-2">AI가 입력하신 정보를 바탕으로 유해/위험요인과 환경영향을 매핑했습니다.</p>
              </div>
              
              <div className="space-y-6">
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                    <Shield className="mr-2 h-5 w-5 text-primary-600" /> 도출된 주요 위험 요인 (ISO 45001)
                  </h4>
                  <div className="space-y-3">
                    {result.hazards.map(h => (
                      <div key={h.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-slate-800">{h.description} <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded ml-2">{h.type}</span></p>
                          <p className="text-sm text-slate-500 mt-1">권장 조치: {h.recommendations.join(', ')}</p>
                        </div>
                        <div className="text-right">
                          <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", h.riskLevel === 'High' ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800")}>
                            위험도: {h.riskLevel}
                          </span>
                          <p className="text-xs text-slate-400 mt-1">P:{h.probability} × S:{h.severity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-center pt-6">
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="btn-primary w-full py-3 text-lg"
                >
                  대시보드로 이동하여 상세 작업 시작
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}