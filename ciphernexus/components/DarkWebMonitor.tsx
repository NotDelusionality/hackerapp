
import React, { useState } from 'react';
import { intelligenceService } from '../services/intelligence';

export const DarkWebMonitor: React.FC = () => {
  const [identifier, setIdentifier] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier) return;

    setIsScanning(true);
    setReport(null);
    setError(null);

    try {
      const result = await intelligenceService.analyzeThreat(identifier);
      setReport(result);
    } catch (err: any) {
      setError(err.message || 'AWS OSINT node error. Investigation suspended.');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto py-6">
      <header className="text-center max-w-2xl mx-auto">
        <h2 className="text-4xl font-extrabold text-white mb-4">AWS OSINT Cluster</h2>
        <p className="text-slate-400 leading-relaxed">
          Privately hosted identity intelligence. Scans utilize isolated AWS scrapers 
          to identify data exposures without leaving your secure network perimeter.
        </p>
      </header>

      <div className="relative">
        <form onSubmit={handleScan} className="flex flex-col sm:flex-row items-stretch space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1 relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-emerald-500 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search email, username, or IP address..."
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full bg-slate-900 border-2 border-slate-800 rounded-2xl pl-12 pr-4 py-5 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-all text-lg font-medium"
            />
          </div>
          <button
            type="submit"
            disabled={isScanning}
            className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold py-5 px-10 rounded-2xl transition-all shadow-xl shadow-emerald-600/20 flex items-center justify-center space-x-3"
          >
            {isScanning ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                <span className="uppercase tracking-widest text-sm">Processing...</span>
              </>
            ) : (
              <span className="uppercase tracking-widest text-sm">Scan Node</span>
            )}
          </button>
        </form>
      </div>

      {error && (
        <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center font-medium shadow-sm">
          {error}
        </div>
      )}

      {report && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl animate-[slideUp_0.5s_ease-out]">
          <div className="p-10 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="text-2xl font-black text-white">Security Intelligence Report</h3>
                <span className="text-[10px] font-bold bg-slate-800 text-slate-400 px-2 py-1 rounded uppercase tracking-tighter">AWS Verified</span>
              </div>
              <p className="text-slate-500 font-mono text-sm">Asset: {identifier}</p>
            </div>
            <div className="flex items-center space-x-6">
               <div className="text-right">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Exposure Factor</p>
                  <p className={`text-2xl font-black ${
                    report.riskScore > 70 ? 'text-red-500' : 
                    report.riskScore > 40 ? 'text-amber-500' : 'text-emerald-500'
                  }`}>
                    {report.riskScore}%
                  </p>
               </div>
            </div>
          </div>
          
          <div className="p-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Compromise Indicators</h4>
                <div className="flex flex-wrap gap-2">
                  {report.potentialExposureSources?.map((source: string, idx: number) => (
                    <span key={idx} className="bg-slate-950 text-slate-400 border border-slate-800 px-3 py-1.5 rounded-lg text-sm font-bold">
                      {source}
                    </span>
                  )) || <span className="text-slate-600 text-sm">No critical flags.</span>}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Executive Summary</h4>
                <p className="text-slate-300 leading-relaxed text-lg italic bg-slate-950 p-6 rounded-2xl border border-slate-800">
                  {report.summary}
                </p>
              </div>
            </div>

            <div className="space-y-8">
               <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">AWS Mitigation Roadmap</h4>
                  <ul className="space-y-3">
                    {report.securityRecommendations?.map((rec: string, idx: number) => (
                      <li key={idx} className="flex items-start space-x-4 p-4 bg-slate-800/40 rounded-xl border border-slate-800">
                        <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center mt-0.5">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-slate-300 font-medium text-sm">{rec}</span>
                      </li>
                    ))}
                  </ul>
               </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};
