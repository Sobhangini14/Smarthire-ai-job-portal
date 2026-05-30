import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🚀 SmartHire AI Job Portal</h1>
      <h2>Find Your Dream Job with AI</h2>

      <br />

      <Link to="/login">
        <button>Login</button>
      </Link>

      <Link to="/signup">
        <button style={{ marginLeft: "10px" }}>Signup</button>
      </Link>

      <Link to="/jobs">
        <button style={{ marginLeft: "10px" }}>Browse Jobs</button>
      </Link>
    </div>
  );
}

export default Home;