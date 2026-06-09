"use client";

import React, { useState } from "react";
import styles from "./product-detail.module.scss";
import Image from "next/image";
import { Product } from "@/types/product.types";
import { useCart } from "@/hook/useCart";

export default function ProductDetail({ product }: { product: Product }) {
  const { addProductToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const isInStock = product.stock > 0;

  const handleDecrement = () => {
    if (quantity) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleAddToCart = () => {
    if (isInStock) {
      addProductToCart({
        ...product,
        quantity,
      });

      setQuantity(1);
      alert("Added " + quantity + " of " + product.name + " to cart");
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.imageWrapper}>
            <Image
              src={product.imageUrl.trimEnd()}
              alt={product.name}
              width={600}
              height={600}
              priority
            />
          </div>

          <div className={styles.info}>
            <span className={styles.category}>{product.category}</span>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.price}>${product.price.toFixed(2)}</p>
            <span
              className={`${styles.stock} ${!isInStock ? styles.outOfStock : ""}`}
            >
              {isInStock
                ? `${product.stock} available in stock`
                : "Out of stock"}
            </span>

            <hr className={styles.divider} />
            <p className={styles.description}>{product.description}</p>
            <hr className={styles.divider} />

            {isInStock && (
              <div className={styles.quantitySection}>
                <label htmlFor="quantity" className={styles.label}>
                  Quantity
                </label>
                <div className={styles.quantityControl}>
                  <button
                    onClick={handleDecrement}
                    className={styles.quantityButton}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>

                  <span className={styles.quantityValue}>{quantity}</span>

                  <button
                    onClick={handleIncrement}
                    className={styles.quantityButton}
                    disabled={quantity >= product.stock}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <button
              className={styles.addToCartButton}
              onClick={handleAddToCart}
              disabled={!isInStock}
              aria-label="Add to cart"
            >
              {isInStock ? "Add to cart" : "Out of stock"}
            </button>

            <p className={styles.sku}>SKU: {product.sku}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
