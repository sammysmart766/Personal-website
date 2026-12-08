import { GridStack } from "gridstack";
import "gridstack/dist/gridstack.min.css";
import { useEffect, useRef } from "react";
import { DashboardGridContent } from "./stockAnalysisDashboard";


function DashboardGrid({stockData}) {

  useEffect(() => {
 GridStack.init();
  }, []);


  //   const [count, setCount] = useState(0);

  return (
    <div>
      DASHBOARD GRID COMPONENT
      <div className="grid-stack">
        {/* First Row */}
        <div className="grid-stack-item" gs-w="3">
          <DashboardGridContent className="grid-stack-item-content">
            <div>{stockData.basicInfo.marketCap}</div>
            <div>MARKET CAP</div>
          </DashboardGridContent>
        </div>
        <div className="grid-stack-item" gs-w="3">
          <DashboardGridContent className="grid-stack-item-content">
            <div>{stockData.basicInfo.fullTimeEmployees}</div>
            <div>EMPLOYEES</div>
          </DashboardGridContent>
        </div>
        <div className="grid-stack-item" gs-w="3">
          <DashboardGridContent className="grid-stack-item-content">
            <div>{stockData.basicInfo.totalRevenue}</div>
            <div>TOTAL REVENUE</div>
          </DashboardGridContent>
        </div>
        <div className="grid-stack-item" gs-w="3">
          <DashboardGridContent className="grid-stack-item-content">
            <div>{stockData.basicInfo.trailingEps}</div>
            <div>EARNINGS PER SHARE</div>
          </DashboardGridContent>
        </div>
      </div>
      {/* {JSON.stringify(stockData)} */}
    </div>
  );
}

export default DashboardGrid;
