import { useState } from 'react';
import { LayoutDashboard, ReceiptText, Moon, Sun, UserCircle, Menu, X } from 'lucide-react';
import { useFinance } from './context/FinanceContext';
import DashboardView from './components/DashboardView';
import TransactionsView from './components/TransactionsView';
import { cn } from './utils';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { role, setRole, theme, toggleTheme } = useFinance();

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false); // Close mobile menu when navigating
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-900 transition-colors overflow-hidden relative">
      
      {/* Mobile Backdrop overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/40 dark:bg-black/60 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 shadow-2xl lg:shadow-none",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">FinDash</h1>
          <button 
            className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          <button
            onClick={() => handleTabChange('dashboard')}
            className={cn(
              "w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors",
              activeTab === 'dashboard'
                ? "bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-medium"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50"
            )}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => handleTabChange('transactions')}
            className={cn(
              "w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors",
              activeTab === 'transactions'
                ? "bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-medium"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50"
            )}
          >
            <ReceiptText size={20} />
            <span>Transactions</span>
          </button>
        </nav>
      </aside>

      {/* Main Content Dashboard */}
      <div className="flex-1 flex flex-col h-full w-full min-w-0">
        
        {/* Top Header */}
        <header className="h-auto min-h-16 py-3 lg:py-0 lg:h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between lg:justify-end px-4 lg:px-8 shrink-0 transition-colors">
          
          {/* Mobile menu toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors mr-2"
          >
            <Menu size={24} />
          </button>

          <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-6 ml-auto">
            {/* Role Toggle */}
            <div className="flex items-center space-x-1 sm:space-x-2 bg-slate-100 dark:bg-slate-700 p-1 rounded-lg">
              <button
                onClick={() => setRole('viewer')}
                className={cn(
                  "px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition-colors",
                  role === 'viewer' 
                    ? "bg-white dark:bg-slate-600 shadow-sm text-slate-800 dark:text-slate-200" 
                    : "text-slate-500 dark:text-slate-400"
                )}
              >
                Viewer
              </button>
              <button
                onClick={() => setRole('admin')}
                className={cn(
                  "px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition-colors",
                  role === 'admin' 
                    ? "bg-white dark:bg-slate-600 shadow-sm text-slate-800 dark:text-slate-200" 
                    : "text-slate-500 dark:text-slate-400"
                )}
              >
                Admin
              </button>
            </div>
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors hidden sm:block"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            
            {/* Mobile Theme Toggle (condensed) */}
            <button
              onClick={toggleTheme}
              className="p-1 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full sm:hidden"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Profile Avatar */}
            <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
              <UserCircle size={22} className="sm:w-6 sm:h-6" />
              <span className="text-xs sm:text-sm font-medium capitalize hidden min-[400px]:inline-block">{role}</span>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' ? <DashboardView /> : <TransactionsView />}
        </main>
      </div>
      
    </div>
  );
}

export default App;
