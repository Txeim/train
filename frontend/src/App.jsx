import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import Intro from './components/Intro';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  if (loading) return null;

  return (
    <Router>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/intro" /> : <Navigate to="/signup" />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/intro" /> : <Login setAuth={setIsAuthenticated} />} />
        <Route path="/signup" element={isAuthenticated ? <Navigate to="/intro" /> : <Signup setAuth={setIsAuthenticated} />} />
        <Route path="/intro" element={isAuthenticated ? <Intro setAuth={setIsAuthenticated} /> : <Navigate to="/signup" />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard setAuth={setIsAuthenticated} /> : <Navigate to="/signup" />} />
      </Routes>
    </Router>
  );
}

export default App;
