import { Link, useNavigate } from 'react-router-dom';

export default function NavBar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="brand">Hotel App</div>
      <div className="links">
        <Link to="/rooms">Rooms</Link>
        <Link to="/clients">Clients</Link>
        <Link to="/reservations">Reservations</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
