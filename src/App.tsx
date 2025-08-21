import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface StockQuote {
  symbol: string;
  price: number;
  changePercent: number;
}

interface TimeSeriesDaily {
  [date: string]: {
    "1. open": string;
    "2. high": string;
    "3. low": string;
    "4. close": string;
    "5. volume": string;
  };
}

const SYMBOLS = ["AAPL", "MSFT", "GOOGL"]; // You can add more

export default function App() {
  const [stockData, setStockData] = useState<StockQuote[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<any>(null);
  const [selectedSymbol, setSelectedSymbol] = useState<string>("AAPL");

  const API_KEY = process.env.REACT_APP_AVAPI_KEY;

  useEffect(() => {
    async function fetchStocks() {
      setLoading(true);
      setError(null);

      try {
        // Fetch global quote for all symbols in parallel
        const promises = SYMBOLS.map(async (symbol) => {
          const res = await fetch(
            `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`
          );
          const data = await res.json();
          const quote = data["Global Quote"];
          if (!quote) throw new Error("Invalid API response");

          return {
            symbol,
            price: parseFloat(quote["05. price"]),
            changePercent: parseFloat(
              quote["10. change percent"].replace("%", "")
            ),
          } as StockQuote;
        });

        const results = await Promise.all(promises);
        setStockData(results);
      } catch (e) {
        setError("Failed to fetch stock data.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    fetchStocks();
  }, [API_KEY]);

  useEffect(() => {
    async function fetchChart() {
      if (!selectedSymbol) return;
      setError(null);

      try {
        const res = await fetch(
          `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${selectedSymbol}&apikey=${API_KEY}`
        );
        const data = await res.json();

        if (data["Error Message"] || !data["Time Series (Daily)"]) {
          throw new Error("Invalid chart data");
        }

        const timeSeries: TimeSeriesDaily = data["Time Series (Daily)"];

        const dates = Object.keys(timeSeries)
          .sort()
          .slice(-30); // Last 30 days

        const closes = dates.map((date) =>
          parseFloat(timeSeries[date]["4. close"])
        );

        setChartData({
          labels: dates,
          datasets: [
            {
              label: `${selectedSymbol} Close Price`,
              data: closes,
              borderColor: "rgb(59 130 246)", // Tailwind blue-500
              backgroundColor: "rgba(59, 130, 246, 0.5)",
            },
          ],
        });
      } catch (e) {
        setError("Failed to fetch chart data.");
        console.error(e);
        setChartData(null);
      }
    }

    fetchChart();
  }, [selectedSymbol, API_KEY]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Stock Price Dashboard</h1>

      {/* Stocks Table */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">Stock Quotes</h2>

        {loading && (
          <div className="text-center text-blue-600">Loading stock data...</div>
        )}
        {error && <div className="text-red-600 mb-3">{error}</div>}

        {!loading && !error && (
          <table className="w-full text-left border border-gray-300 rounded-md overflow-hidden">
            <thead className="bg-blue-100">
              <tr>
                <th className="p-3 border-b border-gray-300">Symbol</th>
                <th className="p-3 border-b border-gray-300">Price ($)</th>
                <th className="p-3 border-b border-gray-300">Change %</th>
              </tr>
            </thead>
            <tbody>
              {stockData.map(({ symbol, price, changePercent }) => (
                <tr
                  key={symbol}
                  className="hover:bg-blue-50 cursor-pointer"
                  onClick={() => setSelectedSymbol(symbol)}
                >
                  <td className="p-3 border-b border-gray-300 font-mono">{symbol}</td>
                  <td className="p-3 border-b border-gray-300">{price.toFixed(2)}</td>
                  <td
                    className={`p-3 border-b border-gray-300 ${
                      changePercent >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {changePercent.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Chart Section */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Price Chart: {selectedSymbol}</h2>
        {error && <p className="text-red-600 mb-3">{error}</p>}

        {chartData ? (
          <Line
            data={chartData}
            options={{
              responsive: true,
              plugins: {
                legend: { position: "top" },
                title: { display: true, text: `Last 30 Days Close Price - ${selectedSymbol}` },
              },
              scales: {
                x: { display: true, title: { display: true, text: "Date" } },
                y: { display: true, title: { display: true, text: "Price ($)" } },
              },
            }}
          />
        ) : (
          <p className="text-center text-gray-500">Loading chart...</p>
        )}
      </section>
    </div>
  );
}