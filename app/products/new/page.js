async function addProduct(formData) {
  'use server'

  const name = formData.get('name');
  const price = formData.get('price');

  console.log('伺服器收到：', { name, price });
  // 之後這裡會改成存資料庫
}

export default function NewProductPage() {
  return (
    <div>
      <h1>新增商品</h1>
      <form action={addProduct}>
        <div>
          <label>商品名稱</label>
          <input name="name" type="text" />
        </div>
        <div>
          <label>價格</label>
          <input name="price" type="number" />
        </div>
        <button type="submit">新增</button>
      </form>
    </div>
  );
}