import { findProductById } from '@/lib/products';

export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const id = Number(slug[0]);
  const product = findProductById(id);

  if (!product) {
    return Response.json({ error: '找不到商品' }, { status: 404 });
  }

  return Response.json(product);
}
