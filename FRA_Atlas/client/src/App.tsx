import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { TooltipProvider } from "./components/ui/tooltip"
import { AuthProvider } from "./contexts/AuthContext"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { Layout } from "./components/Layout"
import { PublicLayout } from "./components/PublicLayout"
import { Dashboard } from "./pages/Dashboard"
import { FRAAtlasMap } from "./pages/FRAAtlasMap"
import { ReportsData } from "./pages/ReportsData"
import { Schemes } from "./pages/Schemes"
import { AdminPage } from "./pages/AdminPage"
import { PublicAtlas } from "./pages/PublicAtlas"

function App() {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="light" storageKey="ui-theme">
        <TooltipProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/public" element={<PublicLayout><PublicAtlas /></PublicLayout>} />
              <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
              <Route path="/atlas" element={<ProtectedRoute><Layout><FRAAtlasMap /></Layout></ProtectedRoute>} />
              <Route path="/reports" element={<ProtectedRoute><Layout><ReportsData /></Layout></ProtectedRoute>} />
              <Route path="/schemes" element={<ProtectedRoute><Layout><Schemes /></Layout></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute><Layout><AdminPage /></Layout></ProtectedRoute>} />
            </Routes>
          </Router>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App