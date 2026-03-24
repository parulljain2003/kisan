    import Link from "next/link";
import { products, getProductBySlug } from "@/app/data/products";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="product-detail-page">
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href={`/?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span className="current">{product.name}</span>
      </div>

      <div className="product-detail-grid">
        {/* Product Image */}
        <div className="product-detail-image">
          <img
            src={product.image}
            alt={product.name}
            className="product-img large"
          />
          {product.discount > 0 && (
            <span className="product-badge large">{product.discount}% OFF</span>
          )}
        </div>

        {/* Product Info */}
        <div className="product-detail-info">
          <span className="product-detail-brand">{product.brand}</span>
          <h1>{product.name}</h1>
          <p className="product-detail-size">Size: {product.size}</p>

          <div className="product-detail-pricing">
            <span className="detail-price">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="detail-original">₹{product.originalPrice}</span>
                <span className="detail-savings">
                  Save ₹{product.originalPrice - product.price}
                </span>
              </>
            )}
          </div>

          <p className="product-detail-desc">{product.description}</p>

          <div className="product-detail-actions">
            <button className="btn-add-cart">Add to Cart</button>
            <button className="btn-buy-now">Buy Now</button>
          </div>
        </div>
      </div>

      {/* Features & Usage */}
      <div className="product-extra-info">
        <div className="product-features">
          <h2>Key Features</h2>
          <ul>
            {product.features.map((feature, i) => (
              <li key={i}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="product-usage">
          <h2>How to Use</h2>
          <p>{product.usage}</p>
        </div>
      </div>

      <div className="back-link-wrapper">
        <Link href="/" className="back-link">
          ← Back to All Products
        </Link>
      </div>
    </div>
  );
}
