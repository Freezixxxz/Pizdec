"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// УДАЛИ ЭТИ СТРОКИ, ЕСЛИ ОНИ ЕСТЬ:
// import { useStore } from "../../providers/StoreProvider";
// import ThemeToggle from "../ThemeToggle";

const TopMenu = () => {
  const pathname = usePathname();

  const menuItems = [
    { href: "/", label: "Главная" },
    { href: "/catalog", label: "Каталог", isHot: true },
    { href: "/sell", label: "Продать лут" },
  ];

  return (
    <nav className="hidden lg:flex items-center gap-8">
      {menuItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`text-sm font-bold transition-colors flex items-center gap-2 ${
            pathname === item.href
              ? "text-violet-600"
              : "text-[#0F172A] hover:text-violet-600"
          }`}
        >
          {item.label}
          {item.isHot && (
            <span className="bg-violet-100 text-violet-600 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
              Hot
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
};

export default TopMenu;
