import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Intro = ({ setAuth }) => {
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:7000/api/auth/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserName(response.data.name);
      } catch (err) {
        console.error('Error fetching profile for intro:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    if (setAuth) setAuth(false);
    navigate('/login');
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: 'white',
      width: '100vw',
      position: 'absolute',
      top: 0,
      left: 0
    }}>
      <button
        onClick={handleLogout}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          padding: '10px 20px',
          backgroundColor: '#1c1818ff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: '14px'
        }}
      >
        Logout
      </button>

      {loading ? (
        <h1 style={{ color: 'black', fontSize: '3rem', margin: 0 }}>Loading...</h1>
      ) : (
        <h1 style={{ color: 'black', fontSize: '3rem', margin: 0 }}>
          Hi {userName ? userName : 'User'}!
        </h1>
      )}
    </div>
  );
};

export default Intro;
