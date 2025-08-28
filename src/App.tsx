import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Portfolio from "./components/Portfolio"
import OrangePortfolio from "./components/OrangePortfolio"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/orange-portfolio" element={<OrangePortfolio />} />
      </Routes>
    </Router>
  )
}

export default App
