import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import StockAnalysisDashboard from './stockAnalysisDashboard/stockAnalysisDashboard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <StockAnalysisDashboard/>
  </StrictMode>,
)
