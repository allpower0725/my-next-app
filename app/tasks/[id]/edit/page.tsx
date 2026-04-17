'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Task } from '@/types';

export default function EditTaskPage() {
  const router = useRouter();
  const { id } = useParams();
  const [task, setTask] = useState<Task | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('todo');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/tasks/${id}`)
      .then(res => res.json())
      .then((data: Task) => {
        setTask(data);
        setTitle(data.title);
        setDescription(data.description);
        setStatus(data.status);
      });
  }, [id]);

  async function handleSubmit() {
    if (!title) return;
    setLoading(true);

    await fetch(`/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, status }),
    });

    router.push('/tasks');
    router.refresh();
  }

  if (!task) return <p className="p-8">載入中...</p>;

  return (
    <div className="container mx-auto p-8 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>編輯任務</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">標題 *</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="輸入任務標題"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">描述</label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="輸入任務描述"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">狀態</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todo">待處理</SelectItem>
                <SelectItem value="in_progress">進行中</SelectItem>
                <SelectItem value="done">已完成</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleSubmit} disabled={loading} className="w-full">
            {loading ? '更新中...' : '更新任務'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}