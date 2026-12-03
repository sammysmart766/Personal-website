import { useState } from "react";
import { analyzeStock } from "./stockAnalysisDashboard";

function StockAnalysisDashboard() {
  const [ticker, setTicker] = useState("");
  const [stockData, setStockData] = useState();

  async function runStockAnalysis() {
    const gotStockData = await analyzeStock(ticker);
    setStockData(gotStockData);
  }

  //   const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <div id="stock-analysis-dashboard-title">STOCK ANALYSIS DASHBOARD</div>
        <div id="stock-analysis-dashboard-subtitle">
          Put in a stock symbol you'd like to analyze (e.g. MSFT)
        </div>
        <input
          id="stock-analysis-dashboard-input"
          value={ticker}
          onChange={(e) => setTicker(e.target.value)}
        />
        <button
          className="stock-analysis-dashboard-button"
          onClick={() => runStockAnalysis()}
        >
          Analyze
        </button>
        <div id="stock-analysis-dashboard-data">
          {stockData && JSON.stringify(stockData, null, 2)}
        </div>
      </div>
      {/* <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div> */}
    </>
  );
}

export default StockAnalysisDashboard;