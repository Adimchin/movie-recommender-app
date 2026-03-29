import { useEffect, useRef, useState} from "react";
import { Link } from "react-router";
import {useNavigate} from "react-router";
import {
  Search,
  Bell,
  User,
  TextAlignJustify,
  ChevronDown,
  X,
} from "lucide-react";

function Header() {

 const headerRef = useRef<HTMLDivElement>(null);
 const [showSearch, setShowSearch] = useState(false);
 const [searchInput, setSearchInput] = useState("");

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

  const navigate = useNavigate();

  // handle controlled input for search
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      // Handle search submission, e.g., navigate to search results page
      navigate(`/search?search=${encodeURIComponent(searchInput)}`);
      setShowSearch(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate(`/search?search=${encodeURIComponent(searchInput)}`);
    setShowSearch(false);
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
        {/* Auth Buttons - Login and Sign Up */}
        <div className="hidden sm:flex gap-3 items-center font-semibold text-[14px]">
          <Link to={"/signup-login"}>
            <button className="px-4 py-2 text-gray-300 hover:text-white transition-colors">
              Login
            </button>
          </Link>
          <Link to={"/signup-login"}>
            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors">
              Sign Up
            </button>
          </Link>
        </div>

        {/* Search Bar */}
        {showSearch && (
          <form className="flex items-center gap-2" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search movies..."
              className="bg-white/10 text-white font-normal md:w-35 lg:w-auto  placeholder-gray-400 px-3 py-1 rounded text-sm tracking-wide focus:outline-none focus:bg-white/20"
              value={searchInput}
              onChange={handleSearchInputChange}
              onKeyDown={handleKeyDown}

            />
            <button type="submit" className="text-blue-400 hover:text-blue-300">
              <Search size={18} />
            </button>
          </form>
        )}

        {/* Search Toggle */}
        {/* Close Search Button */}
        {showSearch ? (
          <X
            size={21}
            className="text-white cursor-pointer hover:text-white/70"
            onClick={() => {
              setShowSearch(false);
            }}
          />
        ) : (
             <Search
          size={21}
          className="text-white cursor-pointer hover:text-white/70"
          onClick={() => setShowSearch(!showSearch)}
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
