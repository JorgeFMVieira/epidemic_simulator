import React, { useContext } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import AppRoutes from "./routes";
import Navbar from "./components/Navbar/Navbar";
import "./index.css";

const AppContent: React.FC = () => {
  const { token } = useContext(AuthContext);

  return (
    <>
      {token && <Navbar />}
      <AppRoutes />
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

export default App;
