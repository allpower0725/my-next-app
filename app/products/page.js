
export default async function Home() {
  const res = await fetch('https://dummyjson.com/products?limit=5');
  const data = await res.json();
  const products = data.products;

  return (
    <div>
      <h1>商品列表</h1>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}