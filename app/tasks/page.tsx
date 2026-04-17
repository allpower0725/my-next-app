import { Task } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Link from 'next/link';

const statusMap = {
  todo: { label: '待處理', variant: 'secondary' },
  in_progress: { label: '進行中', variant: 'default' },
  done: { label: '已完成', variant: 'outline' },
} as const;

export default async function TasksPage() {
  const res = await fetch('http://localhost:3000/api/tasks', { cache: 'no-store' });
  const tasks: Task[] = await res.json();

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">任務管理</h1>
        <Button asChild>
          <Link href="/tasks/new">新增任務</Link>
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>標題</TableHead>
            <TableHead>描述</TableHead>
            <TableHead>狀態</TableHead>
            <TableHead>建立日期</TableHead>
            <TableHead>操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task: Task) => (
            <TableRow key={task.id}>
              <TableCell className="font-medium">{task.title}</TableCell>
              <TableCell>{task.description}</TableCell>
              <TableCell>
                <Badge variant={statusMap[task.status].variant}>
                  {statusMap[task.status].label}
                </Badge>
              </TableCell>
              <TableCell>{task.createdAt}</TableCell>
              <TableCell>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/tasks/${task.id}/edit`}>編輯</Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}