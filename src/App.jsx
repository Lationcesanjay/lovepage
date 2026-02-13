import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import NextPage from "./pages/NextPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/nextpage" element={<NextPage />} />
    </Routes>
  );
}

export default App;
