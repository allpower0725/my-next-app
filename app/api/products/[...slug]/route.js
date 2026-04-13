export async function GET(request, { params }) {
//   const { id } = await params;
  const { slug } = await params;
  const id = slug[0]
  const products = [
    { id: 1, name: "機械鍵盤", price: 2500 },
    { id: 2, name: "降噪耳機", price: 4900 },
    { id: 3, name: "USB Hub", price: 890 },
  ];

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return Response.json({ error: '找不到商品' }, { status: 404 });
  }

  return Response.json(product);
}