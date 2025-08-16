import { Home, LineChart, Package, Stars } from "lucide-react";
import Link from "next/link";
import React from "react";

function DashboardAside({ active }: { active: string }) {
  return (
    <div className="hidden border-r bg-background md:block border-l">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <Link
              href="/dashboard"
              className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${
                active === "dashboard"
                  ? "bg-muted text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <Home className="h-4 w-4" />
              لوحة التحكم
            </Link>

            <Link
              href="/dashboard/products"
              className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${
                active === "products"
                  ? "bg-muted text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <Package className="h-4 w-4" />
              المنتجات{" "}
            </Link>
            <Link
              href="/dashboard/categories"
              className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${
                active === "categories"
                  ? "bg-muted text-primary"
                  : "text-muted-foreground"
              }`}
            >
              <Stars className="h-4 w-4" />
              الأقسام
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default DashboardAside;
