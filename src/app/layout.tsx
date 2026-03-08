import "./globals.css";
import Link from "next/link";
import { ShoppingBag, User } from "lucide-react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white">
        <nav className="bg-black text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50">
          <Link href="/" className="text-xl font-light tracking-[0.3em] uppercase">
            Luminous <span className="font-bold">Crystal</span>
          </Link>
          <div className="flex items-center gap-8 text-xs uppercase tracking-widest">
            <Link href="/" className="hover:text-gray-400 transition">Shop</Link>
            <Link href="/admin/dashboard" className="hover:text-gray-400 transition">Admin</Link>
            <div className="flex gap-4 border-l border-gray-700 pl-8">
              <User size={18} className="cursor-pointer" />
              <ShoppingBag size={18} className="cursor-pointer" />
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}