import { Routes, Route, Link } from "react-router-dom";
import Home from "./routes/Home.jsx";
import Editor from "./routes/Editor.jsx";

function App() {
  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
        <Link to="/">Home</Link> | <Link to="/editor">Editor</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/editor/:id?" element={<Editor />} />
      </Routes>
    </div>
  );
}

export default App;
