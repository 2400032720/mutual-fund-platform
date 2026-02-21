import { useParams } from "react-router-dom";

function FundDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: "40px" }}>
      <h1>Fund Details</h1>
      <p>Fund ID: {id}</p>
      <p>Here we will show detailed NAV, risk analysis, returns, and performance charts.</p>
    </div>
  );
}

export default FundDetails;