import './globals.css';
import Link from 'next/link';

function Navbar() {
  return (
    <nav>
      <Link href="/">首頁</Link> |{" "}
      <Link href="/about">關於</Link> |{" "}
      <Link href="/products">商品</Link>
    </nav>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}