import type { ReactNode } from 'react';

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <aside>商品分類側邊欄</aside>
      {children}
    </div>
  );
}
