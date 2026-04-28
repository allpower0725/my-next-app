export type Product = {
  id: number;
  title: string;
  price: number;
  inStock?: boolean;
}

export type Task = {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  createdAt: string;
  updatedAt: string;
}
