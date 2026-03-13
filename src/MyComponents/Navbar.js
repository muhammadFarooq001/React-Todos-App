import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#21202e", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "white" }}>
      <h1>MyTodoApp</h1>
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
        <Link to="/summary" style={{ color: "white", textDecoration: "none" }}>Summary</Link>
      </div>
    </nav>
  );
}

export default Navbar;