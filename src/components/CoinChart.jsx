
import { Line } from "react-chartjs-2";
import { useState, useEffect } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";

import "chartjs-adapter-date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
);

const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinChart = ({ coinId }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!coinId) {
      setError("Coin ID is missing.");
      setLoading(false);
      return;
    }

    const fetchPrices = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `${API_URL}/${coinId}/market_chart?vs_currency=usd&days=7`
        );

        if (!res.ok) {
          throw new Error(`API request failed: ${res.status}`);
        }

        const data = await res.json();

        if (!data.prices) {
          throw new Error("Price data is not available.");
        }

        const prices = data.prices.map((price) => ({
          x: price[0],
          y: price[1],
        }));
        console.log('Prices...........' , +prices);

        setChartData({
          datasets: [
            {
              label: "Price (USD)",
              data: prices,
              fill: true,
              borderColor: "#007bff",
              backgroundColor: "rgba(0, 123, 255, 0.1)",
              pointRadius: 0,
              tension: 0.3,
            },
          ],
        });
    
      } catch (err) {
        console.error("Coin chart API error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
  }, [coinId]);

  if (loading) return <p>Loading chart...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!chartData) return <p>Chart data not available.</p>;

  return (
    <div style={{ marginTop: "30px", height: "350px" }}>
      <Line
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,

          plugins: {
            legend: {
              display: false,
            },
            tooltip: {
              mode: "index",
              intersect: false,
            },
          },

          scales: {
            x: {
              type: "time",
              time: {
                unit: "day",
              },
              ticks: {
                autoSkip: true,
                maxTicksLimit: 7,
              },
            },

            y: {
              ticks: {
                callback: (value) =>
                  `$${Number(value).toLocaleString()}`,
              },
            },
          },
        }}
      />
    </div>
  );
};
    // </div>
    // <div className="coin-chart">
    //   <h2>7-Day Price Chart</h2>

    //   <Line
    //     data={chartData}
    //     options={{
    //       responsive: true,
    //       maintainAspectRatio: false,
    //       scales: {
    //         x: {
    //           type: "time",
    //           time: {
    //             unit: "day",
    //           },
    //         },
    //         y: {
    //           beginAtZero: false,
    //         },
    //       },
    //     }}
    //   />
    // </div>
//   );
// };

export default CoinChart;
