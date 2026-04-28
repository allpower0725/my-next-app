import prisma from '@/lib/prisma';
import { Prisma } from '@prisma/client';
import { z } from 'zod';

const updateTaskSchema = z.object({
  title: z.string().trim().min(1, '標題為必填').max(200, '標題最多 200 字'),
  description: z.string().trim().max(2000, '描述最多 2000 字').optional().default(''),
  status: z.enum(['todo', 'in_progress', 'done']),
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

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const task = await prisma.task.findUnique({
    where: { id: Number(id) },
  });

  if (!task) {
    return Response.json({ error: '找不到任務' }, { status: 404 });
  }

  return Response.json(toTaskResponse(task));
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = updateTaskSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json({ error: '欄位格式錯誤' }, { status: 400 });
  }

  try {
    const task = await prisma.task.update({
      where: { id: Number(id) },
      data: parsed.data,
    });

    return Response.json(toTaskResponse(task));
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return Response.json({ error: '找不到任務' }, { status: 404 });
    }

    throw error;
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    await prisma.task.delete({
      where: { id: Number(id) },
    });
    return Response.json({ success: true });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return Response.json({ error: '找不到任務' }, { status: 404 });
    }

    throw error;
  }
}
