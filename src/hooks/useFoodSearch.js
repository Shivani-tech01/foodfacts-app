import { useState } from "react";
import axios from "axios";

function useFoodSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchFood = async (query) => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(
        "https://world.openfoodfacts.org/cgi/search.pl",
        {
          params: {
            search_terms: query,
            search_simple: 1,
            action: "process",
            json: 1,
          },
        }
      );

      setResults(response.data.products || []);
    } catch (err) {
      if (err.response) {
        setError("Server error. Try again later.");
      } else {
        setError("No internet connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, searchFood };
}

export default useFoodSearch;