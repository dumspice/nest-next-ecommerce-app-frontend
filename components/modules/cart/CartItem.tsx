"use client";

import type { CartItemType } from "@/types/cart.types";
import styles from "./cart-item.module.scss";
import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { useCart } from "@/hook/useCart";

export default function CartItem({ item }: { item: CartItemType }) {
  const { product, quantity } = item;
  const {
    decrementProductQuantity,
    incrementProductQuantity,
    removeProductFromCart,
  } = useCart();

  const itemTotal = product.price * quantity;

  const handleDecrement = async () => {
    await decrementProductQuantity(product.id);
  };

  const handleIncrement = async () => {
    if (quantity < product.stock) {
      await incrementProductQuantity(product.id);
    } else {
      alert(`Only ${product.stock} left in stock`);
    }
  };

  const handleRemove = async () => {
    if (window.confirm(`Remove ${product.name} from cart?`)) {
      await removeProductFromCart(product.id);
    }
  };

  return (
    <div className={styles.cartItem}>
      <Link className={styles.imageWrapper} href={`/${product.id}`}>
        <Image
          src={
            product.imageUrl.trimEnd() ??
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          }
          alt={product.name}
          width={120}
          height={120}
          className={styles.image}
        />
      </Link>

      <div className={styles.details}>
        <div className={styles.info}>
          <Link href={`/${product.id}`} className={styles.name}>
            {product.name}
          </Link>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          {product.stock <= 5 && (
            <span className={styles.lowStock}>
              Only {product.stock} left in stock
            </span>
          )}
        </div>

        <div className={styles.actions}>
          <div className={styles.quantityControl}>
            <button
              onClick={handleDecrement}
              className={styles.quantityButton}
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

          <div className={styles.itemTotal}>${itemTotal.toFixed(2)}</div>

          <button
            className={styles.removeButton}
            onClick={handleRemove}
            aria-label="Remove item"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
