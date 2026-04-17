import { tasks } from '@/lib/data';

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const task = tasks.find(t => t.id === Number(id));

  if (!task) {
    return Response.json({ error: '找不到任務' }, { status: 404 });
  }

  return Response.json(task);
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const index = tasks.findIndex(t => t.id === Number(id));

  if (index === -1) {
    return Response.json({ error: '找不到任務' }, { status: 404 });
  }

  tasks[index] = { ...tasks[index], ...body };
  return Response.json(tasks[index]);
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = tasks.findIndex(t => t.id === Number(id));

  if (index === -1) {
    return Response.json({ error: '找不到任務' }, { status: 404 });
  }

  tasks.splice(index, 1);
  return Response.json({ success: true });
}