import { createProduct, listProducts } from '@/lib/products';

export async function GET() {
  return Response.json(listProducts());
}

export async function POST(request: Request) {
  const body = await request.json(); // 拿到前端送來的資料

  // 簡單驗證
  const title = typeof body.title === 'string' ? body.title : body.name;
  const price = Number(body.price);

  if (!title || Number.isNaN(price) || price <= 0) {
    return Response.json(
      { error: '名稱和價格為必填' },
      { status: 400 }
    );
  }

  const newProduct = createProduct({ title, price });

  return Response.json(newProduct, { status: 201 });
}
