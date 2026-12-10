import { Line } from 'react-chartjs-2';
import { CategoryScale } from 'chart.js';
import Chart from 'chart.js/auto';
import { PrimaryColor } from './stockAnalysisDashboard';

Chart.register(CategoryScale);


function LineChartContent({PriceHistory}) {
  const lineChartData = {
    labels: Object.keys(PriceHistory),
    datasets: [
      {
        data: Object.values(PriceHistory),
        borderColor: PrimaryColor,
        borderWidth: 2,
        pointRadius: 0,
      },
    ],
  };

  return (
    <Line
      data={lineChartData}
      options={{
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: "Historical Stock Price",
          },
          legend: {
            display: false,
          },
        },
      }}
    />
  );
}


export default LineChartContent;
