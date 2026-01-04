import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import Coin from "./components/Coin";

const options = {
  method: "GET",
  url: "https://investing-cryptocurrency-markets.p.rapidapi.com/coins/list",
  params: {
    edition_currency_id: "12",
    time_utc_offset: "28800",
    lang_ID: "1",
    sort: "PERC1D_DN",
    page: "1",
  },
  headers: {
    "x-rapidapi-key": "0bb88d90camsh764f29f9b541961p15915djsn29c5780c03d4",
    "x-rapidapi-host": "investing-cryptocurrency-markets.p.rapidapi.com",
  },
};

function App() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.request(options);

        // ✅ CORRECT DATA PATH
        const cryptoCoins =
          response.data.data[0].screen_data.crypto_table.crypto_table_data;

        setCoins(cryptoCoins);
        console.log("Coins:", cryptoCoins);
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  // ✅ SAFE SEARCH FILTER
  const filteredCoins = coins.filter(
    (coin) =>
      coin.name &&
      coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="coin-app">
      <div className="coin-search">
        <h1 className="coin-text">Search a Currency</h1>
        <form>
          <input
            type="text"
            placeholder="Search"
            className="coin-input"
            onChange={handleChange}
          />
        </form>
      </div>

      {filteredCoins.length === 0 ? (
        <p>No coins found</p>
      ) : (
        filteredCoins.map((coin) => (
          <Coin
            key={coin.id}
            name={coin.name}
            symbol={coin.symbol}
            price={coin.last_price}
            priceChange={coin.change_1d}
            marketcap={coin.market_cap}
          />
        ))
      )}
    </div>
  );
}

export default App;
