import prisma from '@/lib/prisma';
import { z } from 'zod';

const createTaskSchema = z.object({
  title: z.string().trim().min(1, '標題為必填').max(200, '標題最多 200 字'),
  description: z.string().trim().max(2000, '描述最多 2000 字').optional().default(''),
  status: z.enum(['todo', 'in_progress', 'done']).optional().default('todo'),
});

function toTaskResponse(task: {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    ...task,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  };
}

export async function GET() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return Response.json(tasks.map(toTaskResponse));
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = createTaskSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json({ error: '標題為必填' }, { status: 400 });
  }

  const newTask = await prisma.task.create({
    data: parsed.data,
  });

  return Response.json(toTaskResponse(newTask), { status: 201 });
}
