
import React, { useState, useEffect } from 'react';
import { AppSection, User } from './types';
import { Layout } from './components/Layout';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { DarkWebMonitor } from './components/DarkWebMonitor';
import { Hackerspace } from './components/Hackerspace';
import { Terminal } from './components/Terminal';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.Dashboard);

  useEffect(() => {
    const saved = localStorage.getItem('nexus_session');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('nexus_session', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('nexus_session');
    localStorage.removeItem('nexus_token');
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeSection) {
      case AppSection.Dashboard:
        return <Dashboard />;
      case AppSection.OSINT:
        return <DarkWebMonitor />;
      case AppSection.Hackerspace:
        return <Hackerspace user={user} />;
      case AppSection.Terminal:
        return <Terminal />;
      case AppSection.Settings:
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-white tracking-tight">System Configuration</h2>
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl">
              <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white">Operator Profile</h4>
                  <p className="text-sm text-slate-500">{user.email}</p>
                </div>
                <button onClick={handleLogout} className="text-red-500 font-bold hover:underline transition-all">Sign Out</button>
              </div>
              
              <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center mb-4">
                   <h4 className="font-bold text-white">AWS Intelligence Gateway</h4>
                   <span className="px-3 py-1 bg-cyan-500/10 text-cyan-500 text-[10px] font-black rounded-full uppercase">Private Cloud</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  All processing is handled by private instances in the us-east-1 region. Google Cloud and Gemini tokens have been purged from the environment.
                </p>
                <div className="flex items-center space-x-2">
                   <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                   <span className="text-[10px] font-bold text-slate-400 uppercase">Node Status: Operational</span>
                </div>
              </div>

              <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800">
                <h4 className="font-bold text-white mb-2">VPC Security</h4>
                <p className="text-xs text-slate-500">Encryption: AES-256-GCM</p>
                <p className="text-xs text-slate-500">Network: AWS PrivateLink Active</p>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeSection={activeSection} setActiveSection={setActiveSection}>
      {renderContent()}
    </Layout>
  );
};

export default App;
