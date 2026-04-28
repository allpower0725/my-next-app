import { Product } from '@/types';

export let products: Product[] = [
  { id: 1, title: '機械鍵盤', price: 2500 },
  { id: 2, title: '降噪耳機', price: 4900 },
  { id: 3, title: 'USB Hub', price: 890 },
];

export function listProducts() {
  return products;
}

export function findProductById(id: number) {
  return products.find((product) => product.id === id);
}

export function createProduct(input: { title: string; price: number }) {
  const newProduct: Product = {
    id: products.length + 1,
    title: input.title,
    price: input.price,
  };

  products.push(newProduct);
  return newProduct;
}
