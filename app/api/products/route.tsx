const products = [
  { id: 1, name: "機械鍵盤", price: 2500 },
  { id: 2, name: "降噪耳機", price: 4900 },
  { id: 3, name: "USB Hub", price: 890 },
];

export async function GET() {
  return Response.json(products);
}

export async function POST(request) {
  const body = await request.json();  // 拿到前端送來的資料

  // 簡單驗證
  if (!body.name || !body.price) {
    return Response.json(
      { error: '名稱和價格為必填' },
      { status: 400 }
    );
  }

  const newProduct = {
    id: products.length + 1,
    name: body.name,
    price: body.price,
  };

  products.push(newProduct);

  return Response.json(newProduct, { status: 201 });
}