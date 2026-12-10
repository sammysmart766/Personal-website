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

export const PrimaryColor = styled.div`
    color: rgb(134, 200, 251)
`

export const VerticalAlignContainer = styled.div`
    width : 100%;
    height : 100vh;
    display : table;
`
export const VerticalALignContent = styled.div`
    display: table-cell;
    vertical-align: middle;
`

export const DashboardGridContainer = styled.div`
    width:80%;
    margin:0 auto;
    border: solid red 1px;
`
export const DashboardGridContent = styled.div`
    background-color: white;
    border-radius: 50px
    padding: 15px
`
