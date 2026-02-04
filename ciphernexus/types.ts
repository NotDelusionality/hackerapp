
export type ProjectStatus = 'Backlog' | 'In Progress' | 'Review' | 'Completed';

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'Operator' | 'Admin';
}

export interface Task {
  id: string;
  content: string;
  completed: boolean;
}

export interface HackerspaceProject {
  id: string;
  title: string;
  owner: string;
  description: string;
  status: ProjectStatus;
  tags: string[];
  tasks: Task[];
  updatedAt: string;
}

// Fix: Expanded SecurityEvent types to support values used in Dashboard.tsx ('Attack', 'Vulnerability', 'General')
export interface SecurityEvent {
  id: string;
  timestamp: string;
  type: 'Audit' | 'Incident' | 'Maintenance' | 'Attack' | 'Vulnerability' | 'General';
  title: string;
  summary: string;
}

// Fix: Added missing OnionSite interface to resolve export error in storage service
export interface OnionSite {
  id: string;
  name: string;
  url: string;
  status: 'online' | 'offline' | 'unstable';
  lastChecked: string;
  category: string;
}

export enum AppSection {
  Dashboard = 'dashboard',
  OSINT = 'osint',
  Hackerspace = 'hackerspace',
  Terminal = 'terminal',
  Settings = 'settings'
}