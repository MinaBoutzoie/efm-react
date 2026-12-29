
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./pages/Navbar"
import ProgrammeCan from "./programmecan"
import ListDemaned from "./pages/listdemaned"
import AddDemaned from "./pages/ajouterdemened"

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<ProgrammeCan />} />
          <Route path="/ListDemaned" element={<ListDemaned />} />
          <Route path="/Ajouter" element={<AddDemaned />} />
        </Routes>
      </div>

    </BrowserRouter>
  )
}

export default App
