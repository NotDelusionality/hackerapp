
import React, { useState, useEffect } from 'react';
import { HackerspaceProject, ProjectStatus, User } from '../types';
import { serverService } from '../services/server';

interface Props {
  user: User;
}

export const Hackerspace: React.FC<Props> = ({ user }) => {
  const [projects, setProjects] = useState<HackerspaceProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await serverService.fetchProjects(user.id);
      setProjects(data);
      setLoading(false);
    };
    load();
  }, [user.id]);

  const updateProject = async (p: HackerspaceProject) => {
    const next = projects.map(x => x.id === p.id ? p : x);
    setProjects(next);
    await serverService.syncProjects(user.id, next);
  };

  const addProject = async () => {
    const newP: HackerspaceProject = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'Initiate Directive',
      owner: user.username,
      description: 'Define scope and objectives here.',
      status: 'Backlog',
      tags: ['Operational'],
      tasks: [],
      updatedAt: new Date().toISOString()
    };
    const next = [...projects, newP];
    setProjects(next);
    await serverService.syncProjects(user.id, next);
  };

  const deleteProject = async (id: string) => {
    const next = projects.filter(p => p.id !== id);
    setProjects(next);
    await serverService.syncProjects(user.id, next);
  };

  const columns: ProjectStatus[] = ['Backlog', 'In Progress', 'Review', 'Completed'];

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-40 space-y-4">
      <div className="w-10 h-10 border-4 border-slate-800 border-t-emerald-500 rounded-full animate-spin"></div>
      <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Synchronizing Workspace...</p>
    </div>
  );

  return (
    <div className="space-y-10 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white mb-2 tracking-tight">Project Board</h2>
          <p className="text-slate-500 font-medium">Enterprise-grade project tracking and workflow optimization.</p>
        </div>
        <button 
          onClick={addProject}
          className="bg-white text-slate-950 hover:bg-slate-200 px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-xl shadow-white/10 flex items-center space-x-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
          <span>NEW PROJECT</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 overflow-x-auto pb-10">
        {columns.map(status => (
          <div key={status} className="flex flex-col min-w-[300px] space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  status === 'Backlog' ? 'bg-slate-600' :
                  status === 'In Progress' ? 'bg-amber-500' :
                  status === 'Review' ? 'bg-indigo-500' : 'bg-emerald-500'
                }`}></div>
                <h3 className="font-black text-slate-400 text-xs uppercase tracking-[0.2em]">{status}</h3>
              </div>
              <span className="text-slate-700 text-[10px] font-black bg-slate-900 px-2 py-0.5 rounded-full">
                {projects.filter(p => p.status === status).length}
              </span>
            </div>
            
            <div className="space-y-4 flex-1">
              {projects.filter(p => p.status === status).map(project => (
                <div 
                  key={project.id} 
                  className="bg-slate-900 border border-slate-800 p-6 rounded-3xl group hover:border-white/20 transition-all shadow-lg active:scale-[0.98]"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-bold text-white text-lg leading-tight group-hover:text-emerald-400 transition-colors">{project.title}</h4>
                    <button 
                      onClick={(e) => { e.stopPropagation(); deleteProject(project.id); }}
                      className="text-slate-700 hover:text-red-500 p-1 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-3 mb-6 font-medium leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map(t => (
                      <span key={t} className="text-[9px] bg-slate-950 text-slate-500 px-2 py-1 rounded-lg border border-slate-800 font-bold uppercase">{t}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-slate-800">
                    <div className="flex items-center space-x-2">
                       <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-black text-slate-400">
                         {project.owner[0].toUpperCase()}
                       </div>
                       <span className="text-[10px] font-bold text-slate-600 uppercase">Lead: {project.owner}</span>
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => {
                          const idx = columns.indexOf(status);
                          if (idx > 0) updateProject({...project, status: columns[idx-1]});
                        }}
                        className="p-2 hover:bg-slate-800 rounded-xl text-slate-600 hover:text-white transition-all"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                      </button>
                      <button 
                         onClick={() => {
                          const idx = columns.indexOf(status);
                          if (idx < columns.length - 1) updateProject({...project, status: columns[idx+1]});
                        }}
                        className="p-2 hover:bg-slate-800 rounded-xl text-slate-600 hover:text-white transition-all"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {projects.filter(p => p.status === status).length === 0 && (
                <div className="h-32 border-2 border-dashed border-slate-800/50 rounded-3xl flex items-center justify-center group hover:border-slate-700 transition-colors">
                   <span className="text-slate-800 text-[10px] font-black uppercase tracking-widest group-hover:text-slate-600 transition-colors">Zero Assignments</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
