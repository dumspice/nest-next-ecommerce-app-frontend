"use client";

import React from "react";
import styles from "./header.module.scss";
import Link from "next/link";
import { LayoutDashboard, ShoppingCart } from "lucide-react";
import { useCart } from "@/hook/useCart";
import { useAuth } from "@/hook/useAuth";
import { useRouter } from "next/navigation";

export default function Header() {
  const { totalItems } = useCart();
  const { isAuthenticated, isLoading, user, logout } = useAuth();
  const router = useRouter();

  const handleDashboardClick = () => {
    if (user && user.role === "ADMIN") {
      router.push("/admin");
    } else {
      router.push("/user");
    }
  };

  const handleLogoutClick = async () => {
    await logout();
  };

  const handleLoginClick = () => {
    router.push("/auth/login");
  };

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
                disabled={isLoading}
              >
                {isLoading ? "Logging out..." : "Logout"}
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
