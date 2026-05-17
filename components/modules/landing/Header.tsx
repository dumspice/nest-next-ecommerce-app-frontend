"use client";

import React from "react";
import styles from "./header.module.scss";
import Link from "next/link";
import { LayoutDashboard, ShoppingCart } from "lucide-react";

export default function Header() {
  const totalItems = 2;
  const isAuthenticated = false;

  const handleDashboardClick = () => {};
  const handleLogoutClick = () => {};
  const handleLoginClick = () => {};
  return (
    <header className={styles.header}>
      {/* container */}
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          STOREFRONT
        </Link>

        {/* Icons */}
        <div className={styles.actions}>
          <Link href="/cart" className={styles.cartButton}>
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className={styles.cartBadge}>{totalItems}</span>
            )}
          </Link>
          {isAuthenticated ? (
            <>
              <LayoutDashboard onClick={handleDashboardClick} />
              <button
                onClick={handleLogoutClick}
                className={styles.logoutButton}
              >
                Logout
              </button>
            </>
          ) : (
            <button className={styles.loginButton} onClick={handleLoginClick}>
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
