import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { LoginPage } from "@/pages/login"
import { Dashboard } from "@/pages/dashboard"
import { ThemeProvider } from "@/components/theme-provider"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
