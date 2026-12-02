import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/sidebar";
import Home from "./pages/Home";
import MatchDetails from "./pages/MatchDetails";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar /> <Home />
            </>
          }
        />

        <Route path="/match/:fixtureId" element={<MatchDetails />} />
      </Routes>
    </>
  );
}

export default App;
