import UserBlock from "./UserBlock";
import LogoBlock from "./LogoBlock";
import SearchBlock from "./SearchBlock";

const Header = () => {
  return (
    <header className="glass sticky top-4 z-50 w-full max-w-7xl mx-auto px-2 sm:px-4 md:px-8 rounded-2xl flex items-center justify-between gap-2 md:gap-4 py-2 md:py-3">
      {/* Левая часть */}
      <div className="shrink-0">
        <LogoBlock />
      </div>

      {/* Поиск */}
      <div className="flex-1 max-w-2xl mx-auto hidden sm:block">
        <SearchBlock />
      </div>

      {/* Правая часть с кнопкой темы */}
      <div className="shrink-0 flex items-center gap-2 md:gap-4">
        <UserBlock />
      </div>
    </header>
  );
};

export default Header;
