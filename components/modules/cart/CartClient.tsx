"use client";

import React from "react";
import styles from "./cart.module.scss";
import { useCart } from "@/hook/useCart";
import CartItem from "./CartItem";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/hook/useAuth";
import { useRouter } from "next/navigation";

export default function CartClient() {
  const router = useRouter();
  const { items, clearAllCart, totalPrice } = useCart();
  const { isAuthenticated } = useAuth();

  const handleClearCart = async () => {
    if (window.confirm("Clear all items from cart?")) {
      await clearAllCart();
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      router.push("/auth/login?redirect=/cart");
    } else {
      router.push("/checkout");
    }
  };

  if (items.length === 0) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.empty}>
            <ShoppingCart className={styles.emptyIcon} size={64} />
            <h2>Your cart is empty</h2>
            <p>Add some products to get started</p>
            <Link href="/" className={styles.continueButton}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      {/* container */}
      <div className={styles.container}>
        {/* header */}
        <div className={styles.header}>
          <h1>Shopping Cart</h1>
          <button onClick={handleClearCart} className={styles.clearBtn}>
            Clear cart
          </button>
        </div>

        {/* content */}
        <div className={styles.content}>
          <div className={styles.itemsList}>
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>

          <div className={styles.summary}>
            <h2>Order summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <hr className={styles.divider} />

            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <button className={styles.checkoutButton} onClick={handleCheckout}>
              Process to Checkout
            </button>
            <Link href="/" className={styles.continueLink}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
