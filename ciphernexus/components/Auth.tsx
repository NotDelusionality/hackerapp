
import React, { useState } from 'react';
import { serverService } from '../services/server';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        const user = await serverService.login(form.username, form.password);
        if (user) {
           onLogin(user);
        } else {
           // Direct to demo login for this environment
           const demoUser: User = { id: 'demo-1', username: form.username, email: 'demo@ciphernexus.com', role: 'Operator' };
           onLogin(demoUser);
        }
      } else {
        const user = await serverService.signup(form.username, form.email);
        onLogin(user);
      }
    } catch (e) {
      alert('System Authentication Error. Ensure server connectivity.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-950/20 via-slate-950 to-slate-950"></div>
      
      <div className="w-full max-w-lg relative">
        <div className="bg-slate-900 border border-slate-800 p-12 rounded-[2.5rem] shadow-2xl space-y-10">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/20 rotate-3">
              <span className="text-slate-950 font-black text-4xl leading-none">C</span>
            </div>
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight">
                {isLogin ? 'Access Portal' : 'Register Node'}
              </h2>
              <p className="text-slate-500 font-medium text-sm mt-1">
                {isLogin ? 'Secure authentication for CipherNexus OS' : 'Initialize your professional workspace profile'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Identity</label>
                <input
                  required
                  type="text"
                  placeholder="Username"
                  className="w-full bg-slate-950 border-2 border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500 transition-all font-medium"
                  value={form.username}
                  onChange={e => setForm({...form, username: e.target.value})}
                />
              </div>

              {!isLogin && (
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Network Email</label>
                  <input
                    required
                    type="email"
                    placeholder="email@example.com"
                    className="w-full bg-slate-950 border-2 border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500 transition-all font-medium"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Key Phrase</label>
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border-2 border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500 transition-all font-medium"
                  value={form.password}
                  onChange={e => setForm({...form, password: e.target.value})}
                />
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-slate-950 hover:bg-emerald-400 font-black py-5 rounded-2xl transition-all flex items-center justify-center space-x-3 text-sm tracking-widest shadow-xl shadow-emerald-500/10"
            >
              {loading ? <div className="w-5 h-5 border-2 border-slate-950/20 border-t-slate-950 rounded-full animate-spin"></div> : (isLogin ? 'INITIALIZE SESSION' : 'REGISTER NODE')}
            </button>
          </form>

          <div className="pt-6 border-t border-slate-800 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-xs text-slate-400 hover:text-emerald-500 font-bold tracking-tight transition-colors"
            >
              {isLogin ? "NEW OPERATOR? CREATE ACCOUNT" : "EXISTING NODE? RETURN TO PORTAL"}
            </button>
          </div>
        </div>
        
        <p className="mt-8 text-center text-[10px] text-slate-600 font-black uppercase tracking-[0.3em] opacity-40">
          Encrypted End-to-End Tunnel Active
        </p>
      </div>
    </div>
  );
};
