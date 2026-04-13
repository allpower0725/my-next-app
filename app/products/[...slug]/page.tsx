async function getProduct(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  return res.json();
}

export default async function ProductDetail({ params }) {
  // const { id } = await params;  // ← 加上 await
  const { slug } = await params;
  const id = slug[0]
  const product = await getProduct(id);

  return (
    <div>
      <h1>{product.title}</h1>
      <p>${product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}