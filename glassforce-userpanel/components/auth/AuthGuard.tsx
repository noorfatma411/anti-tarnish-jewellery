"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const authPaths = [
        "/login",
        "/register",
        "/verify-otp",
        "/forgot-password",
      ];
      const publicPaths = [
        "/",
        "/products",
        "/product-details",
        "/listing",
        "/support",
      ];

      const isAuthPath = authPaths.some(
        (path) => pathname === path || pathname.startsWith(path + "/"),
      );
      const isPublicPath = publicPaths.some(
        (path) => pathname === path || pathname.startsWith(path + "/"),
      );

      if (!token) {
        if (!isAuthPath && !isPublicPath) {
          // Redirect to login with callbackUrl so user comes back after login
          setAuthorized(false);
          router.replace(`/login`);
        } else {
          setAuthorized(true);
        }
      } else {
        if (isAuthPath) {
          // If has token but on login/register, redirect to callbackUrl or home
          const callbackUrl = searchParams.get("callbackUrl") || "/";
          router.replace(callbackUrl);
        } else {
          setAuthorized(true);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, [pathname, router, searchParams]);

  const isAuthPage = ["/login", "/register", "/verify-otp"].some((path) =>
    pathname.startsWith(path),
  );

  if (loading || (!authorized && !isAuthPage)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return <>{children}</>;
}
