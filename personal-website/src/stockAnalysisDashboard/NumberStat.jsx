import {VerticalAlignContainer, VerticalALignContent} from "./stockAnalysisDashboard";
import styled from 'styled-components'
import { PrimaryColor } from "./stockAnalysisDashboard";


const NumberDisplay = styled.div`
    color: blue;
    font-size: 20px;
`

const LabelDisplay = styled.div`
    font-weight: bold;
    font-size: 12px
`

function formatNumber(n) {
  if (typeof n !== "number") return n;
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(n);
}


function NumberStat({value, label, center}) {




  return (
    <VerticalAlignContainer style={{ 
        height: "100%",
        textAlign: center ? "center" : "left" ,
        }}>
      <VerticalALignContent>
          <NumberDisplay><PrimaryColor>{formatNumber(value)}</PrimaryColor></NumberDisplay>
          <LabelDisplay>{label}</LabelDisplay>
      </VerticalALignContent>
    </VerticalAlignContainer>
  );
}

export default NumberStat;
