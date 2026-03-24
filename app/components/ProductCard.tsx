import Link from "next/link";
import { Product } from "@/app/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}`} className="product-card">
      <div className="product-card-image">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
        />
        {product.discount > 0 && (
          <span className="product-badge">{product.discount}% OFF</span>
        )}
      </div>
      <div className="product-card-body">
        <span className="product-brand">{product.brand}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-size">{product.size}</p>
        <div className="product-pricing">
          <span className="product-price">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="product-original-price">
              ₹{product.originalPrice}
            </span>
          )}
        </div>
        {product.originalPrice > product.price && (
          <p className="product-savings">
            Save ₹{product.originalPrice - product.price}
          </p>
        )}
      </div>
    </Link>
  );
}
