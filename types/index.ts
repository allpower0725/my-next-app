export type Product = {
  id: number;
  title: string;
  price: number;
  inStock?: boolean;  // ? 表示可選，有沒有都行
}