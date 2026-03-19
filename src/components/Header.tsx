import {
  Search,
  Bell,
  User,
  TextAlignJustify,
  ChevronDown,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";

function Header() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 0) {
          headerRef.current?.classList.add("bg-black/30", "backdrop-blur-sm");
          headerRef.current?.classList.remove("bg-transparent");
        } else {
          headerRef.current?.classList.add("bg-transparent");
          headerRef.current?.classList.remove(
            "bg-black/30",
            "backdrop-blur-sm",
          );
        }
      });
    }
  }, []);

  // Focus search input when it appears
  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [showSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchInput)}`);
      setShowSearch(false);
      setSearchInput("");
    }
  };

  return (
    <header
      className="flex text-red-600 text-2xl font-extrabold tracking-tighter p-5 items-center fixed z-50 top-0 left-0 right-0 transition-all duration-500 ease-in-out"
      ref={headerRef}
    >
      <div className="mr-7 grow md:grow-0">
        <span className="text-white">MOVIE</span>
        <span>WORLD</span>
        
      </div>
      <div className="gap-5 font-semibold text-[15px] text-gray-300 grow hidden md:flex">
        <Link to={"/"}>
          <div className="hover:text-white cursor-pointer">Home</div>
        </Link>
        <Link to={'/see-more?category=popular'}>
        <div className="hover:text-white cursor-pointer">Movies</div>
        </Link>
        <Link to={'/see-more?category=tv-series'}>
        <div className="hover:text-white cursor-pointer">Tv shows</div>
        </Link>
        <div className="hover:text-white cursor-pointer">More</div>
      </div>
      <div className="flex gap-5 items-center">
        {/* Search Bar */}
        {showSearch && (
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search movies..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="bg-white/10 text-white placeholder-gray-400 px-3 py-1 rounded text-sm focus:outline-none focus:bg-white/20"
            />
            <button type="submit" className="text-blue-400 hover:text-blue-300">
              <Search size={18} />
            </button>
          </form>
        )}

        {/* Search Toggle */}
        <Search
          size={21}
          className="text-white cursor-pointer hover:text-white/70"
          onClick={() => setShowSearch(!showSearch)}
        />

        {/* Close Search Button */}
        {showSearch && (
          <X
            size={21}
            className="text-white cursor-pointer hover:text-white/70"
            onClick={() => {
              setShowSearch(false);
              setSearchInput("");
            }}
          />
        )}

        <Bell
          size={21}
          className="text-white cursor-pointer hover:text-white/70"
        />
        <div className="flex items-center gap-0.5">
          <User size={21} className="text-white cursor-pointer" />
          <ChevronDown
            size={21}
            className="text-white hidden sm:block cursor-pointer hover:text-white/70"
          />
        </div>
        <TextAlignJustify
          size={21}
          className="text-white cursor-pointer hover:text-white/70 md:hidden"
        />
      </div>
    </header>
  );
}

export default Header;
