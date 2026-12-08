import { useState } from "react";
import { ClipLoader } from "react-spinners";
import { analyzeStock, VerticalAlignContainer, VerticalALignContent, DashboardGridContainer} from "./stockAnalysisDashboard";
import "./stockAnalysisDashboard.css";
import DashboardGrid from "./DashboardGrid";

function StockAnalysisDashboard() {
  const [ticker, setTicker] = useState("");
  const [stockData, setStockData] = useState();
  const [gotData, setGotData] = useState(false);
  const [loading, setLoading] = useState(false);

  async function runStockAnalysis() {
    setLoading(true);
    try {
      const gotStockData = await analyzeStock(ticker);
      if (gotStockData) {
        setStockData(gotStockData);
        setGotData(true);
      }
    } finally {
      setLoading(false);
    }
  }

  if (gotData) {
    return (
      <VerticalAlignContainer>
        <VerticalALignContent>
          <DashboardGridContainer>
            <div>
              <div onClick={() => setGotData(false)}>BACK</div>
              <div id="stock-analysis-dashboard-data">
                <DashboardGrid stockData={stockData}></DashboardGrid>
                {/* {stockData && JSON.stringify(stockData, null, 2)} */}
              </div>
            </div>
          </DashboardGridContainer>
        </VerticalALignContent>
      </VerticalAlignContainer>
    );
  }

  //   const [count, setCount] = useState(0);

  return (
    <VerticalAlignContainer>
        <VerticalALignContent>
            <div>
                <div id="stock-analysis-dashboard-title">STOCK ANALYSIS DASHBOARD</div>
                <div id="stock-analysis-dashboard-subtitle">
                Put in a stock symbol you'd like to analyze (e.g. MSFT)
                </div>

                {loading ? (
                <ClipLoader color="#333333" size={40} />
                ) : (
                <>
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
                </>
                )}
            </div>
        </VerticalALignContent>
    </VerticalAlignContainer>
  );
}

export default StockAnalysisDashboard;




      {/* <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div> */}