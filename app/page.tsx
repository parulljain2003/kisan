"use client";

import { useState } from "react";
import { products, getProductsByCategory, categories } from "@/app/data/products";
import ProductCard from "@/app/components/ProductCard";
import CategoryFilter from "@/app/components/CategoryFilter";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredProducts = getProductsByCategory(selectedCategory);

  return (
    <>
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Nourish the Soil.<br />
            <span>Harvest More.</span>
          </h1>
          <p>
            Top-grade fertilizers, certified seeds, and essential crop care
            supplies — all in one place, delivered to your doorstep.
          </p>
          <a href="#products" className="hero-cta">
            Browse Products
          </a>
        </div>
        <div className="hero-decoration">
          <svg viewBox="0 0 200 200" width="300" height="300">
            <circle cx="100" cy="100" r="80" fill="rgba(255,255,255,0.08)" />
            <circle cx="100" cy="100" r="60" fill="rgba(255,255,255,0.05)" />
            <path
              d="M100 30 Q130 70 100 100 Q70 70 100 30Z"
              fill="rgba(255,255,255,0.15)"
            />
            <path
              d="M100 100 Q130 130 100 170 Q70 130 100 100Z"
              fill="rgba(255,255,255,0.1)"
            />
          </svg>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="stat-item">
          <strong>500+</strong>
          <span>Products</span>
        </div>
        <div className="stat-item">
          <strong>10K+</strong>
          <span>Growers Served</span>
        </div>
        <div className="stat-item">
          <strong>50+</strong>
          <span>Brands</span>
        </div>
        <div className="stat-item">
          <strong>Free</strong>
          <span>Delivery*</span>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <div className="section-header">
          <h2>Our Products</h2>
          <p>Explore our handpicked range of crop and garden supplies</p>
        </div>

        <CategoryFilter
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="no-products">No products found in this category.</p>
        )}
      </section>

      {/* Info Section */}
      <section className="info-section">
        <h2>Why Shop with MAG Agrofert?</h2>
        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3>Genuine Products</h3>
            <p>Every item is 100% authentic, sourced straight from verified manufacturers.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <h3>Fast Delivery</h3>
            <p>Reliable nationwide shipping with free delivery on orders above ₹999.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 9V5a3 3 0 00-6 0v4" />
                <rect x="2" y="9" width="20" height="13" rx="2" />
                <circle cx="12" cy="16" r="1" />
              </svg>
            </div>
            <h3>Best Prices</h3>
            <p>Unbeatable prices with regular deals and bulk-buy discounts on every order.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
            </div>
            <h3>Expert Support</h3>
            <p>Get personalized guidance from our team of experienced agronomists.</p>
          </div>
        </div>
      </section>
    </>
  );
}
