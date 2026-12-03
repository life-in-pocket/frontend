import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { getToken } from './api/tokenStorage';
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Modal from './pages/Modal';
import Statistic from "./pages/Statistic";
import VerifyPage from "./pages/VerifyPage";
import Library from "./pages/Library";
import Bank from "./pages/Bank";

function ProtectedRoute({ children }: { children: React.ReactNode }): React.ReactNode {
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children;
}

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/pocket" replace />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-email" element={<VerifyPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/pocket" element={
          <ProtectedRoute>
            <Modal />
          </ProtectedRoute>
        }/>
        <Route path="/statistics" element={
          <ProtectedRoute>
            <Statistic />
          </ProtectedRoute>
        } />
        <Route path="/library" element={
          <ProtectedRoute>
            <Library />
          </ProtectedRoute>
        } />
        <Route path="/bank" element={
          <ProtectedRoute>
            <Bank />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/pocket" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
