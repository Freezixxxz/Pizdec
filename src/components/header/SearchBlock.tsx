"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const SearchBlock = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Перенаправляем в каталог с параметром поиска
      router.push(`/catalog?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      // Если поиск пустой, просто идем в каталог
      router.push("/catalog");
    }
  };

  return (
    <div className="flex-1 max-w-xl hidden md:block">
      <form onSubmit={handleSearch} className="relative group">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск скинов, аккаунтов, услуг..."
          className="w-full bg-white/50 border border-white/60 text-[#0F172A] pl-12 pr-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all placeholder:text-[#94A3B8] text-sm"
        />
        <button
          type="submit"
          className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50 group-focus-within:opacity-100 transition-opacity"
        >
          <Image
            src="/icons-header/icon-search.png"
            alt="Поиск"
            width={40}
            height={40}
          />
        </button>
      </form>
    </div>
  );
};

export default SearchBlock;
