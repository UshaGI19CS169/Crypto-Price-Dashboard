import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
// import CoinCard from "./components/CoinCard";
// import LimitSelector from "./components/LimitSelector";
// import FilterInput from "./components/FilterInput";
// import SortSelector from "./components/SortSelector";
import HomePage from './pages/home';
import AboutPage from "./pages/about";
import Header from "./components/Header";
import NotFoundPage from "./pages/not-found";
import CoinDetailPage from "./pages/coin-detail";
const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(10);
  const [filter , setFilter] = useState('');
  const [sortBy, setSortBy] = useState('market_cap_desc');

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        if (!API_URL) {
          throw new Error("API URL is missing. Check your .env file.");
        }

        const res = await fetch(
          `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await res.json();

        console.log(data);
        setCoins(data);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, [limit]);
    

  return (
    <>
    <Header/>
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            coins={coins}
            filter={filter}
            setFilter={setFilter}
            limit={limit}
            setLimit={setLimit}
            sortBy={sortBy}
            setSortBy={setSortBy}
            loading={loading}
            error={error}
          />
        }
      />
      <Route path='/about' element={<AboutPage/>}/>
       <Route path="/coin/:id" element={<CoinDetailPage />} />
      <Route path='*' element={<NotFoundPage/>} />

    </Routes>
    </>
  );
};


export default App;