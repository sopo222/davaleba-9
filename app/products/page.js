import Link from "next/link";

async function getProducts() {
  const res = await fetch("https://fakestoreapi.com/products", { cache: 'no-store' });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function ProductsPage() {
  let products;
  try {
    products = await getProducts();
  } catch {
    return <div>Error: Failed to load products.</div>;
  }

  return (
    <div>
      {products.map(product => (
        <Link key={product.id} href={`/products/${product.id}`}>
          <div className="product-card">
            <img src={product.image} alt={product.title} />
            <div>
              <h3>{product.title}</h3>
              <p>${product.price}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}