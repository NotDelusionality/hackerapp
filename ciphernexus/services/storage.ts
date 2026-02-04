
import { HackerspaceProject, OnionSite } from '../types';

const KEYS = {
  PROJECTS: 'nexus_projects',
  ONION_SITES: 'nexus_onion_sites',
  THEME: 'nexus_theme',
};

export const storageService = {
  getProjects: (): HackerspaceProject[] => {
    const data = localStorage.getItem(KEYS.PROJECTS);
    return data ? JSON.parse(data) : [];
  },
  saveProject: (project: HackerspaceProject) => {
    const projects = storageService.getProjects();
    const index = projects.findIndex(p => p.id === project.id);
    if (index > -1) {
      projects[index] = project;
    } else {
      projects.push(project);
    }
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
  },
  deleteProject: (id: string) => {
    const projects = storageService.getProjects().filter(p => p.id !== id);
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
  },
  getOnionSites: (): OnionSite[] => {
    const data = localStorage.getItem(KEYS.ONION_SITES);
    if (!data) {
      // Seed initial mock data
      const initial: OnionSite[] = [
        { id: '1', name: 'Hidden Wiki V3', url: 'zqktlwiuavvvqqt4ybvgvi7tyo4hjl5xgfuvpdf6otj3ghzjmizq9id.onion', status: 'online', lastChecked: new Date().toISOString(), category: 'Directory' },
        { id: '2', name: 'Torch Search', url: 'torchde362a372v3.onion', status: 'online', lastChecked: new Date().toISOString(), category: 'Search' },
        { id: '3', name: 'Dread Forum', url: 'dreadytof67szth24.onion', status: 'unstable', lastChecked: new Date().toISOString(), category: 'Forum' },
      ];
      localStorage.setItem(KEYS.ONION_SITES, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(data);
  },
};
