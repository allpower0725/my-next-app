import { tasks } from '@/lib/data';
import { Task } from '@/types';

export async function GET() {
  return Response.json(tasks);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.title) {
    return Response.json({ error: '標題為必填' }, { status: 400 });
  }

  const newTask: Task = {
    id: tasks.length + 1,
    title: body.title,
    description: body.description ?? '',
    status: body.status ?? 'todo',
    createdAt: new Date().toISOString().split('T')[0],
  };

  tasks.push(newTask);
  return Response.json(newTask, { status: 201 });
}