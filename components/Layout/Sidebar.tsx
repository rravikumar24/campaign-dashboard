"use client";
import Link from "next/link";
import { Home, BarChart3, Megaphone } from "lucide-react";

export default function Sidebar() {
  const menu = [
    { label: "Dashboard", href: "/", icon: <Home size={18} /> },
    { label: "Campaigns", href: "/campaigns", icon: <Megaphone size={18} /> },
   
  ];

  return (
    <aside className="h-screen w-60 border-r bg-white p-3">
      <h2 className="text-xl font-bold mb-4">Campaign Monitor</h2>

      <nav className="space-y-2">
        {menu.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
