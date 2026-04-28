import { findProductById } from '@/lib/products';
import { notFound } from 'next/navigation';

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const id = Number(slug[0]);
  const product = findProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <h1>{product.title}</h1>
      <p>${product.price}</p>
    </div>
  );
}
