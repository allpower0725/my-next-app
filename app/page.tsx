import { Product } from '@/types';
import { Suspense } from 'react';

async function getProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=5');
  const data = await res.json();
  await new Promise(resolve => setTimeout(resolve, 1000));
  return data.products as Product[];
}

function ProductsFallback() {
  return (<p>商品讀取中...1</p>);
}

async function ProductsList() {
  const products = await getProducts();

  return (
    <>
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </>
  );
}

export default function Page() {
  return (
    <div>
      <h1>商品列表</h1>

      <Suspense fallback={<ProductsFallback />}>
        <ProductsList />
      </Suspense>
    </div>
  );
}