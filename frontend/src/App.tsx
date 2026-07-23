import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import FileUploader from "./components/FileUpload"
import SupportedPlants from "./components/SupportedPlants"

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <nav className="app-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/supported-plants" className="nav-link">Supported Plants</Link>
        </nav>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<FileUploader />} />
            <Route path="/supported-plants" element={<SupportedPlants />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
