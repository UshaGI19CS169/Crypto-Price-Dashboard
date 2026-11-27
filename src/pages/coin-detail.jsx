
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import Spinner from "../components/Spinner";
import CoinChart from "../components/CoinChart";
const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinDetailPage = () => {
  const { id } = useParams();

  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCoin = async () => {
      try {
        if (!id) {
          throw new Error("Coin ID is missing.");
        }

        if (!API_URL) {
          throw new Error("Coin API URL is missing.");
        }

        setLoading(true);
        setError(null);
        setCoin(null);

        const res = await fetch(`${API_URL}/${id}`);

        if (!res.ok) {
          throw new Error(`Failed to fetch coin: ${res.status}`);
        }

        const data = await res.json();
        setCoin(data);

      } catch (err) {
        console.error("Coin details API error:", err);
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchCoin();
  }, [id]);

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return (
      <div className="coin-details-container">
        <Link to="/">Back To Home</Link>
        <p className="error">{error}</p>
      </div>
    );
  }

  if (!coin) {
    return <p>Coin details not available.</p>;
  }

  const marketData = coin.market_data;

  return (
    <div className="coin-details-container">
      <Link to="/">Back To Home</Link>

      <h1>
        {coin.name} ({coin.symbol?.toUpperCase()})
      </h1>

      <img
        src={coin.image?.large}
        alt={coin.name}
        className="coin-detail-image"
      />

      <p>
        {coin.description?.en
          ? coin.description.en.split(".")[0] + "."
          : "Description not available."}
      </p>

      <div className="coin-details-info">
        <h3>Rank: {coin.market_cap_rank ?? "N/A"}</h3>

        <h3>
          Current Price: $
          {marketData?.current_price?.usd?.toLocaleString() ?? "N/A"}
        </h3>

        <h4>
          Market Cap: $
          {marketData?.market_cap?.usd?.toLocaleString() ?? "N/A"}
        </h4>

        <h4>
          24h High: $
          {marketData?.high_24h?.usd?.toLocaleString() ?? "N/A"}
        </h4>

        <h4>
          24h Low: $
          {marketData?.low_24h?.usd?.toLocaleString() ?? "N/A"}
        </h4>

        <h4>
          24h Price Change: $
          {marketData?.price_change_24h?.toFixed(2) ?? "N/A"}
          {" "}(
          {marketData?.price_change_percentage_24h?.toFixed(2) ?? "N/A"}%)
        </h4>

        <h4>
          Circulating Supply:{" "}
          {marketData?.circulating_supply?.toLocaleString() ?? "N/A"}
        </h4>

        <h4>
          Total Supply:{" "}
          {marketData?.total_supply?.toLocaleString() ?? "N/A"}
        </h4>

        <h4>
          All-Time High: $
          {marketData?.ath?.usd?.toLocaleString() ?? "N/A"}
          {" "}on{" "}
          {marketData?.ath_date?.usd
            ? new Date(marketData.ath_date.usd).toLocaleDateString()
            : "N/A"}
        </h4>

        <h4>
          All-Time Low: $
          {marketData?.atl?.usd?.toLocaleString() ?? "N/A"}
          {" "}on{" "}
          {marketData?.atl_date?.usd
            ? new Date(marketData.atl_date.usd).toLocaleDateString()
            : "N/A"}
        </h4>
      </div>
      <CoinChart coinId={coin.id}/>
    </div>
  );
};

export default CoinDetailPage;
