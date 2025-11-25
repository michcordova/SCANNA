import { Login } from './components/Login';
import { Register } from './components/Register';
import { Dashboard } from './components/Dashboard';
import { History } from './components/History';
import { Profile } from './components/Profile';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import { useState } from 'react';

type TabType = 'dashboard' | 'history' | 'profile';
type AuthView = 'login' | 'register';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authView, setAuthView] = useState<AuthView>('login');
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  if (!isLoggedIn) {
    if (authView === 'register') {
      return (
        <Register 
          onRegister={() => setIsLoggedIn(true)} 
          onBackToLogin={() => setAuthView('login')}
        />
      );
    }
    
    return (
      <Login 
        onLogin={() => setIsLoggedIn(true)} 
        onGoToRegister={() => setAuthView('register')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 h-full z-30">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onLogout={() => setIsLoggedIn(false)}
        />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <div className="lg:hidden sticky top-0 z-20">
          <MobileHeader
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onLogout={() => setIsLoggedIn(false)}
          />
        </div>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'history' && <History />}
            {activeTab === 'profile' && <Profile onLogout={() => setIsLoggedIn(false)} />}
          </div>
        </main>
      </div>
    </div>
  );
}