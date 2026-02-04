
import React, { useEffect, useState } from 'react';
import { SecurityEvent, HackerspaceProject } from '../types';
import { serverService } from '../services/server';

export const Dashboard: React.FC = () => {
  const [projects, setProjects] = useState<HackerspaceProject[]>([]);
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  
  useEffect(() => {
    const session = localStorage.getItem('nexus_session');
    if (session) {
      const user = JSON.parse(session);
      serverService.fetchProjects(user.id).then(setProjects);
    }
  }, []);

  const stats = [
    { label: 'Network Integrity', value: 'Stable', color: 'text-emerald-500', bg: 'bg-emerald-500/5' },
    { label: 'Active Projects', value: projects.length.toString(), color: 'text-white', bg: 'bg-slate-900' },
    { label: 'Monitored Assets', value: '0', color: 'text-slate-500', bg: 'bg-slate-900' },
    { label: 'Security Score', value: 'A+', color: 'text-cyan-500', bg: 'bg-cyan-500/5' },
  ];

  return (
    <div className="space-y-10 animate-[fadeIn_0.4s_ease-out]">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-white mb-1">Command Center</h2>
          <p className="text-slate-500 font-medium">System Telemetry & Resource Management</p>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">Global Clock</p>
          <p className="text-sm font-bold text-white">{new Date().toLocaleTimeString()}</p>
        </div>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className={`${stat.bg} border border-slate-800 p-8 rounded-2xl transition-all hover:scale-[1.02] cursor-default`}>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{stat.label}</p>
            <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-white px-2">Recent Intelligence</h3>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            {events.length === 0 ? (
              <div className="p-20 text-center space-y-4">
                <div className="w-16 h-16 bg-slate-800 rounded-full mx-auto flex items-center justify-center opacity-20">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-slate-600 font-medium italic">No critical security events recorded in the last 24 hours.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-800">
                {events.map(event => (
                  <div key={event.id} className="p-6 hover:bg-slate-800/20 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-black uppercase bg-slate-800 text-slate-400 px-2 py-1 rounded">{event.type}</span>
                      <span className="text-xs text-slate-600">{event.timestamp}</span>
                    </div>
                    <h4 className="font-bold text-slate-200">{event.title}</h4>
                    <p className="text-sm text-slate-500 mt-1">{event.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white px-2">Rapid Access</h3>
          <div className="grid grid-cols-1 gap-4">
            <button className="flex items-center space-x-4 p-5 bg-slate-900 border border-slate-800 rounded-2xl hover:border-emerald-500/50 transition-all text-left">
              <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-white">System Audit</p>
                <p className="text-xs text-slate-500">Verify end-to-end encryption</p>
              </div>
            </button>
            <button className="flex items-center space-x-4 p-5 bg-slate-900 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all text-left">
              <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-white">Project Backups</p>
                <p className="text-xs text-slate-500">Sync local cache to cloud</p>
              </div>
            </button>
          </div>
          
          <div className="p-6 bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/20 rounded-2xl">
            <h4 className="font-bold text-white mb-2 text-sm">Real-time Node Status</h4>
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[94%]"></div>
              </div>
              <span className="text-[10px] font-bold text-emerald-500">94% LOAD</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed uppercase tracking-tighter">
              North America Cluster: Active<br/>
              European Gateway: Active<br/>
              AI Neural Engine: Latency 24ms
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};
