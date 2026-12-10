import type { ReactNode } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { getToken } from "./api/tokenStorage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import VerifyPage from "./pages/VerifyPage";
import Pocket from "./pages/Pocket";

function ProtectedRoute({ children }: { children: ReactNode }): ReactNode {
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace />;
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
        <Route
          path="/pocket"
          element={
            <ProtectedRoute>
              <Pocket />
            </ProtectedRoute>
          }
        />
        <Route path="/library" element={<Navigate to="/pocket?type=books" replace />} />
        <Route path="/statistics" element={<Navigate to="/pocket?type=statistics" replace />} />
        <Route path="/bank" element={<Navigate to="/pocket?type=finance" replace />} />
        <Route path="/finance" element={<Navigate to="/pocket?type=finance" replace />} />
        <Route path="*" element={<Navigate to="/pocket" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
