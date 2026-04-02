import useFoodSearch from "../hooks/useFoodSearch";
import FoodCard from "../components/FoodCard";
import ErrorMessage from "../components/ErrorMessage";
import SearchBar from "../components/SearchBar";

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch();

  return (
    <div className="container">
      <SearchBar onSearch={searchFood} />

      {error && <ErrorMessage message={error} />}
      {loading && <p>Loading...</p>}

      {/* GRID ADDED HERE */}
      <div className="grid">
        {results.map((item) => (
          <FoodCard key={item.code} product={item} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;