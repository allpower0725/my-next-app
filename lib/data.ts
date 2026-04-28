import { Task } from '@/types';

export let tasks: Task[] = [
  { id: 1, title: '學習 React', description: '完成 React 基礎學習', status: 'done', createdAt: '2026-04-01', updatedAt: '2026-04-01' },
  { id: 2, title: '學習 Next.js', description: '完成 Next.js 學習', status: 'in_progress', createdAt: '2026-04-05', updatedAt: '2026-04-05' },
  { id: 3, title: '做實戰專案', description: '完成任務管理系統', status: 'todo', createdAt: '2026-04-10', updatedAt: '2026-04-10' },
];
