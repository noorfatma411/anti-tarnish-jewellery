"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { User, Menu, X, LogOut, ShoppingCart, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { logoutUser } from "@/service/authService";
import { toast } from "react-toastify";
import { useUser } from "@/components/provider/UserProvider";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, cartItemsCount, logout } = useUser();
  const isLoggedIn = !!user;
  const userName = user?.name || "User";

  const handleAuthAction = async () => {
    if (isLoggedIn) {
      try {
        await logoutUser();
        logout();
        toast.success("Logged out successfully");
        window.location.href = "/login";
      } catch (error) {
        console.error("Logout failed", error);
        // Even if the server call fails, we should clear the local session
        logout();
        window.location.href = "/login";
      }
    } else {
      router.push("/login");
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Favorites", href: "/favorites" },
    { name: "Orders", href: "/orders" },
    { name: "About Us", href: "/about-us" },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="w-full bg-[#FDFBF7] border-b border-[#D4AF37]/20 font-sans relative z-100">
      <div className="w-full px-4 py-3 flex items-center justify-between">
        {/* Left Side: Logo and Company Name */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-[#D4AF37] text-base md:text-lg font-serif italic text-white shadow-sm">
            L
          </div>
          <div className="flex flex-col">
            <span className="text-base md:text-lg font-serif font-bold leading-tight text-[#1A1A1A]">
              Lumina
            </span>
            <span className="text-[10px] md:text-xs font-medium tracking-wide text-muted-foreground whitespace-nowrap">
              Premium Jewellery
            </span>
          </div>
        </div>

        {/* Middle: Navigation Desktop */}
        <nav className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);

            return (
              <div
                key={link.name}
                className="relative flex flex-col items-center"
              >
                <Link
                  href={link.href}
                  className={`px-3 py-2 lg:px-4 text-sm uppercase tracking-wider font-semibold transition-all ${isActive
                      ? "text-[#D4AF37] border-b-2 border-[#D4AF37]"
                      : "text-[#1A1A1A]/70 hover:text-[#D4AF37]"
                    }`}
                >
                  {link.name}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right Side: Contact, Login, and Hamburger (Mobile) */}
        <div className="flex items-center gap-1.5 md:gap-3">
          {isLoggedIn && (
            <div className="hidden lg:flex items-center gap-2 mr-2 border-r border-[#D4AF37]/20 pr-3">
              <div className="h-8 w-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] font-bold text-xs">
                {userName?.charAt(0).toUpperCase() || "U"}
              </div>
              <span className="text-sm font-medium text-[#1A1A1A] max-w-[100px] truncate">
                {userName}
              </span>
            </div>
          )}



          {isLoggedIn && (
            <Link
              href="/cart"
              className="hidden md:flex relative items-center justify-center p-2 mr-1 text-[#1A1A1A]/70 hover:text-[#D4AF37] transition-colors"
            >
              <ShoppingCart size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#D4AF37] text-[10px] font-bold text-white">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          )}

          {isLoggedIn ? (
            <button
              onClick={handleAuthAction}
              className="hidden md:flex items-center gap-2 border border-red-500/50 px-6 py-2 text-sm font-semibold text-red-500 uppercase tracking-widest transition-all hover:bg-red-50 hover:border-red-500"
            >
              <LogOut size={16} strokeWidth={2.5} />
              Logout
            </button>
          ) : (
            <button
              onClick={handleAuthAction}
              className="hidden md:flex items-center gap-2 border border-[#D4AF37] px-6 py-2 text-sm font-semibold text-[#D4AF37] uppercase tracking-widest transition-all hover:bg-[#D4AF37] hover:text-white"
            >
              <User size={16} strokeWidth={2.5} />
              Login
            </button>
          )}

          {/* Hamburger Menu Button */}
          <button
            className="md:hidden p-1.5 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Side Drawer */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-background/40 backdrop-blur-sm z-90 md:hidden animate-in fade-in duration-300"
            onClick={toggleMenu}
          />
          {/* Side Drawer Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-[75vw] sm:w-[60vw] bg-[#FDFBF7] border-l border-[#D4AF37]/20 shadow-2xl z-100 md:hidden overflow-y-auto animate-in slide-in-from-right duration-300 ease-in-out">
            <div className="flex flex-col h-full">
              {/* Header inside drawer */}
              <div className="flex items-center justify-between p-4 border-b border-[#D4AF37]/20">
                <span className="text-lg font-serif font-bold text-[#D4AF37]">Menu</span>
                <button
                  className="p-1.5 text-muted-foreground hover:bg-accent rounded-lg"
                  onClick={toggleMenu}
                >
                  <X size={24} />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col p-4 gap-2">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname?.startsWith(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`px-4 py-3 text-base uppercase tracking-wider font-semibold transition-all ${isActive
                          ? "text-[#D4AF37] bg-[#D4AF37]/10 border-l-4 border-[#D4AF37]"
                          : "text-[#1A1A1A]/70 hover:bg-black/5 hover:text-[#D4AF37]"
                        }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>

              {/* Footer inside drawer */}
              <div className="mt-auto p-4 border-t border-border space-y-4">


                {isLoggedIn && (
                  <Link
                    href="/cart"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-accent/50 text-foreground font-semibold hover:bg-accent transition-colors mb-2"
                  >
                    <div className="flex items-center gap-3">
                      <ShoppingCart size={20} />
                      <span>My Cart</span>
                    </div>
                    {cartItemsCount > 0 && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {cartItemsCount}
                      </span>
                    )}
                  </Link>
                )}

                <button
                  className={`w-full flex items-center justify-center gap-2 rounded-xl border-[1.5px] py-3 text-base font-bold transition-all active:scale-95 ${isLoggedIn
                      ? "border-red-500 text-red-500 hover:bg-red-50"
                      : "border-primary text-primary hover:bg-primary/5"
                    }`}
                  onClick={handleAuthAction}
                >
                  {isLoggedIn ? (
                    <>
                      <LogOut size={18} strokeWidth={2.5} />
                      Logout
                    </>
                  ) : (
                    <>
                      <User size={18} strokeWidth={2.5} />
                      Login / Sign Up
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
