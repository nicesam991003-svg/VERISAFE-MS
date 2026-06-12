import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShieldAlert, Leaf, Shield, Bell, Activity, Target, Moon, Sun } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';

export default function Layout() {
  const location = useLocation();
  const { theme, toggleTheme, isSandbox } = useStore();
  
  const navItems = [
    { name: '대시보드', path: '/dashboard', icon: LayoutDashboard },
    { name: 'ISO 9001 (품질)', path: '/iso-9001/risk-mapping', icon: Target },
    { name: 'ISO 14001 (환경)', path: '/iso-14001/env-impact', icon: Leaf },
    { name: 'ISO 45001 (안전보건)', path: '/iso-45001/risk-matrix', icon: ShieldAlert },
    { name: '법률 레이더', path: '/alerts/regulatory-radar', icon: Bell },
    { name: '데일리 예찰', path: '/mobile/daily-patrol', icon: Activity },
    { name: '사후심사 준비', path: '/dashboard/surveillance', icon: Shield },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-850 text-slate-300 flex flex-col hidden md:flex">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white tracking-wider">VERISAFE<span className="text-primary-500">MS</span></h1>
          <p className="text-xs text-slate-400 mt-1">통합 GRC & 리스크 관리</p>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group",
                  isActive 
                    ? "bg-primary-600/10 text-primary-400" 
                    : "hover:bg-slate-800 hover:text-white"
                )}
              >
                <Icon className={cn("mr-3 h-5 w-5", isActive ? "text-primary-400" : "text-slate-400 group-hover:text-white")} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium text-white">
              US
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-white">관리자</p>
              <p className="text-xs text-slate-400">admin@sgca.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-8 shadow-sm z-10 transition-colors duration-200">
          <div className="flex items-center">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
              {navItems.find(item => location.pathname.startsWith(item.path))?.name || 'VERISAFE MS'}
            </h2>
            {isSandbox && (
              <span className="ml-4 px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400 border border-orange-200 dark:border-orange-800">
                Sandbox Mode
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-8 bg-slate-50/50 dark:bg-slate-900/50 transition-colors duration-200">
          <div className="max-w-7xl mx-auto animate-fade-in">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
