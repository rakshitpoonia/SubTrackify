import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { isAuthenticated } from "./utils/auth";
import Spinner from "./components/Spinner";
import { UserProvider } from "./context/UserContext";
import { SubProvider } from "./context/SubContext";

// Import Pages
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import Subscriptions from "./pages/Subscriptions";

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication status when component mounts
    const checkAuth = () => {
      const isAuth = isAuthenticated();
      setAuthenticated(isAuth);
      setLoading(false);
    };

    checkAuth();

    // Listen for custom auth state change events
    const handleAuthStateChange = () => {
      checkAuth();
    };

    window.addEventListener("authStateChanged", handleAuthStateChange);

    return () => {
      window.removeEventListener("authStateChanged", handleAuthStateChange);
    };
  }, []);

  if (loading) {
    return (
      <div className="bg-gray-900 min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          {/* Loading Text */}
          <p className="text-white text-lg font-medium">Loading</p>

          {/* Spinner */}
          <div className="w-10 h-10 border-4 border-t-blue-500 border-b-blue-500 border-l-transparent border-r-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <UserProvider>
      <SubProvider>
        <Routes>
          {/* Route Protection */}
          <Route
            path="/sign-in"
            element={authenticated ? <Navigate to="/" replace /> : <SignIn />}
          />
          <Route
            path="/sign-up"
            element={authenticated ? <Navigate to="/" replace /> : <SignUp />}
          />
          <Route
            path="/"
            element={
              authenticated ? <Home /> : <Navigate to="/sign-in" replace />
            }
          />
          <Route
            path="/settings"
            element={
              authenticated ? <Settings /> : <Navigate to="/sign-in" replace />
            }
          />
          <Route
            path="*"
            element={<Navigate to={authenticated ? "/" : "/sign-in"} replace />}
          />
          <Route
            path="/add-subscription"
            element={
              authenticated ? (
                <Subscriptions />
              ) : (
                <Navigate to="/sign-in" replace />
              )
            }
          />
        </Routes>
      </SubProvider>
    </UserProvider>
  );
}

export default App;
