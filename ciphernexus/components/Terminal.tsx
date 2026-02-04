
import React, { useState, useRef, useEffect } from 'react';
import { intelligenceService } from '../services/intelligence';

export const Terminal: React.FC = () => {
  const [history, setHistory] = useState<string[]>(['AWS_CLOUD_SHELL_ESTABLISHED', 'VPC_TUNNEL: ACTIVE', 'TYPE "HELP" FOR CORE DIRECTIVES.']);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const processCommand = async (cmd: string) => {
    const cleanCmd = cmd.toLowerCase().trim();
    setHistory(prev => [...prev, `[USER]: ${cmd}`]);

    if (cleanCmd === 'help') {
      setHistory(prev => [...prev, 'AWS CORE DIRECTIVES:', '- status: Node diagnostics', '- scan: OSINT investigative routine', '- clear: Wipe buffer', '- version: Registry info', '- exit: Shutdown terminal']);
      return;
    }

    if (cleanCmd === 'clear') {
      setHistory(['CIPHER_AWS_SHELL_RELOADED.']);
      return;
    }

    setIsProcessing(true);
    const aiResponse = await intelligenceService.generateTerminalResponse(cmd, history.slice(-5).join('\n'));
    setHistory(prev => [...prev, `[AWS]: ${aiResponse}`]);
    setIsProcessing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && input && !isProcessing) {
      processCommand(input);
      setInput('');
    }
  };

  return (
    <div className="h-[75vh] flex flex-col bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
      <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
           <div className="flex space-x-1.5">
            <div className="w-3 h-3 rounded-full bg-slate-700"></div>
            <div className="w-3 h-3 rounded-full bg-slate-700"></div>
            <div className="w-3 h-3 rounded-full bg-slate-700"></div>
          </div>
          <span className="text-[10px] font-black text-slate-500 tracking-[0.2em] uppercase">AWS Private Shell</span>
        </div>
        <div className="flex items-center space-x-2">
           <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
           <span className="text-[10px] text-cyan-500 font-bold">AWS_VPN_CONNECTED</span>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-10 font-mono text-slate-400 text-sm space-y-2 selection:bg-cyan-500 selection:text-black scroll-smooth leading-relaxed"
      >
        {history.map((line, i) => (
          <div key={i} className={`whitespace-pre-wrap ${line.startsWith('[USER]') ? 'text-white font-bold opacity-60' : 'text-cyan-500/80'}`}>
            {line}
          </div>
        ))}
        {isProcessing && <div className="text-slate-600 italic animate-pulse">REQUEST_IN_FLIGHT...</div>}
      </div>

      <div className="p-6 bg-slate-900 border-t border-slate-800 flex items-center space-x-4">
        <span className="text-slate-500 font-mono font-black text-lg">›</span>
        <input
          autoFocus
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent border-none focus:outline-none text-white font-mono text-lg placeholder-slate-800"
          placeholder="ENTER AWS COMMAND..."
        />
      </div>
    </div>
  );
};
