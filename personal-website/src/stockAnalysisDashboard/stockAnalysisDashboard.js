import styled from 'styled-components'


const stockAnalysisDashboardInput = 'stock-analysis-dashboard-input'
export async function analyzeStock(stockSymbolToAnalyze) {
    if (stockSymbolToAnalyze.length == 0) {
        alert('You must put in a ticker symbol before running analysis')
        return
    }
    const url = 'http://127.0.0.1:5000/analyze-stock/' + stockSymbolToAnalyze
    const response = await fetch(url)
    if (!response.ok){
        alert("There was a problem fetching the analysis for your stock.");
        return
    }
    const Data = await response.json()
    return Data
}

export const VerticalAlignContainer = styled.div`
    width : 100%;
    height : 100vh;
    display : table;
`
export const VerticalALignContent = styled.div`
    display: table-cell;
    vertical-align: middle;
`

