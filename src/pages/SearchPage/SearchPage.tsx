import { useSearchParams } from "react-router";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SearchHeader from "./SearchHeader";
import SearchResults from "./SearchResults";

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  return (
    <div className="bg-slate-950 min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Search Header Section */}
      <SearchHeader query={query} />

      {/* Search Results */}
      <SearchResults query={query} />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default SearchPage;
