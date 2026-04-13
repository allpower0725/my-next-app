import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

async function addProduct(formData: FormData) {
  'use server';

  const name = formData.get('name') as string;
  const price = Number(formData.get('price'));

  console.log('伺服器收到：', { name, price });
  redirect('/products');
}

export default function NewProductPage() {
  return (
    <div className="container mx-auto p-8 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>新增商品</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={addProduct} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">商品名稱</label>
              <Input name="name" type="text" placeholder="輸入商品名稱" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">價格</label>
              <Input name="price" type="number" placeholder="輸入價格" />
            </div>
            <Button type="submit" className="w-full">新增商品</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}