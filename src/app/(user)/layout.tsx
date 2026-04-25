import { Navbar } from "@/components/Navbar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-muted/20 py-12 mt-16">
        <div className="container mx-auto px-4 md:px-8 text-center text-muted-foreground">
          <p className="font-serif text-xl font-bold mb-4">Perfutiq.</p>
          <p className="text-sm">The digital curator of premium fragrances.</p>
          <p className="text-xs mt-8">© 2026 Perfutiq. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
