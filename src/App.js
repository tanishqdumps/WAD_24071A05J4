import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Membership from './pages/Membership';
import Events from './pages/Events';
import Payment from './pages/Payment';
import Contact from './pages/Contact';

const nav = { display:'flex', gap:'16px', padding:'12px 24px', background:'#1a1a2e', alignItems:'center' };
const footer = { textAlign:'center', padding:'16px', background:'#1a1a2e', color:'#eee', fontSize:'13px', marginTop:'auto' };
const navLink = { color:'#eee', textDecoration:'none', fontSize:'14px' };
const logo = { color:'#e94560', fontWeight:'bold', fontSize:'18px', marginRight:'auto' };

function Navbar() {
  return (
    <nav style={nav}>
      <span style={logo}>⚽ SportsClub</span>
      <Link to="/" style={navLink}>Login</Link>
      <Link to="/membership" style={navLink}>Membership</Link>
      <Link to="/events" style={navLink}>Events</Link>
      <Link to="/payment" style={navLink}>Payment</Link>
      <Link to="/contact" style={navLink}>Contact</Link>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div style={{ display:'flex', flexDirection:'column', minHeight:'100vh' }}>
        <Navbar />
        <div style={{ flex:1 }}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/events" element={<Events />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <footer style={footer}>© 2024 24071A05J4. All rights reserved.</footer>
      </div>
    </Router>
  );
}
