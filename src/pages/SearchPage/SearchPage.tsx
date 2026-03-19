import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SearchHeader from "./SearchHeader";
import SearchResults from "./SearchResults";
import { useSearchParams } from "react-router";

function SearchPage() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  return (
    <div className="bg-slate-950 min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Search Header Section */}
      <SearchHeader searchQuery={searchQuery}/>

      {/* Search Results */}
      <SearchResults  searchQuery={searchQuery}/>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default SearchPage;
