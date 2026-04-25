import Link from "next/link";
import { LayoutDashboard, Package, ShoppingBag, Users, Settings, LogOut } from "lucide-react";
import { logout } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-surface-container-low min-h-screen p-6 flex flex-col">
      <div className="mb-10">
        <Link href="/admin" className="font-serif text-2xl font-bold tracking-tight">
          Perfutiq Admin
        </Link>
      </div>
      
      <nav className="flex-1 space-y-2">
        <Link href="/admin" className="flex items-center gap-3 px-3 py-2 rounded-md bg-primary/10 text-primary font-medium">
          <LayoutDashboard className="h-5 w-5" />
          Overview
        </Link>
        <Link href="/admin/products" className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors font-medium">
          <Package className="h-5 w-5" />
          Products
        </Link>
        <Link href="/admin/orders" className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors font-medium">
          <ShoppingBag className="h-5 w-5" />
          Orders
        </Link>
        <Link href="/admin/customers" className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors font-medium">
          <Users className="h-5 w-5" />
          Customers
        </Link>
      </nav>
      
      <div className="mt-auto pt-6 border-t flex flex-col gap-2">
        <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors font-medium">
          <Settings className="h-5 w-5" />
          Settings
        </Link>
        <form action={logout}>
          <button type="submit" className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-error hover:bg-error/10 transition-colors font-medium cursor-pointer">
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </form>
      </div>
    </aside>
  );
}
