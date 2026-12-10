import { GridStack } from "gridstack";
import "gridstack/dist/gridstack.min.css";
import { useEffect, useRef } from "react";
import { DashboardGridContent } from "./stockAnalysisDashboard";
import NumberStat from "./NumberStat";
import LineChartContent from "./lineChartContent";


function DashboardGrid({stockData}) {

  useEffect(() => {
 GridStack.init();
  }, []);


  //   const [count, setCount] = useState(0);

  return (
    <div>
      <div className="grid-stack">
        {/* First Row */}
        <div className="grid-stack-item" gs-w="3">
          <DashboardGridContent className="grid-stack-item-content">
            <NumberStat
             value = {stockData.basicInfo.marketCap}
            label = 'MARKET CAP' center></NumberStat>
          </DashboardGridContent>
        </div>
        <div className="grid-stack-item" gs-w="3">
          <DashboardGridContent className="grid-stack-item-content">
            <NumberStat
             value = {stockData.basicInfo.fullTimeEmployees}
            label = 'EMPLOYEES' center></NumberStat>
          </DashboardGridContent>
        </div>
        <div className="grid-stack-item" gs-w="3">
          <DashboardGridContent className="grid-stack-item-content">
            <NumberStat
             value = {stockData.basicInfo.totalRevenue}
            label = 'TOTAL REVENUE'center></NumberStat>
          </DashboardGridContent>
        </div>
        <div className="grid-stack-item" gs-w="3">
          <DashboardGridContent className="grid-stack-item-content">
            <NumberStat
             value = {stockData.basicInfo.trailingEps}
            label = 'EARNINGS PER SHARE'center></NumberStat>
          </DashboardGridContent>
        </div>
        {/* second Row */}
                <div className="grid-stack-item" gs-w="10" gs-h='3'>
          <DashboardGridContent className="grid-stack-item-content">
            <LineChartContent PriceHistory={stockData.priceHistory}>
            </LineChartContent>
          </DashboardGridContent>
        </div>
      </div>
      {/* {JSON.stringify(stockData)} */}
    </div>
  );
}

export default DashboardGrid;
