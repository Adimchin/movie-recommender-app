import { Search } from "lucide-react";

type SearchHeaderProp = {
  searchQuery: string
}

function SearchHeader({searchQuery}: SearchHeaderProp) {

  return (
    <div className="bg-slate-950 text-white pt-25 pb-10">
      <div className="mx-5 space-y-4 sm:mx-8">
        <div className="flex gap-3 items-center text-blue-500/90">
          <Search size={18} className="mt-1" />
          <span className="text-[15px] font-semibold tracking-wide">
            SEARCH RESULTS
          </span>
        </div>
        <div className="font-bold text-4xl text-transparent bg-clip-text bg-linear-to-r from-30% from-blue-500/90 to-70% to-cyan-500 sm:text-5xl">
          {searchQuery || "Search Movies"}
        </div>
        <p className="text-[16px] text-gray-400 max-w-2xl">
          {searchQuery
            ? `Showing results for "${searchQuery}"`
            : "Enter a search searchQuery to find movies"}
        </p>
      </div>
    </div>
  );
}

export default SearchHeader;
