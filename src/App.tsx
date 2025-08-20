import { Link, Route, Routes, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Reports from './pages/Reports';

const App = () => {
  return (
    <div className="container py-3">
      <nav className="navbar navbar-expand navbar-light bg-light mb-3 rounded">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            React Perf Demo
          </Link>
          <div className="navbar-nav">
            <NavLink className="nav-link" to="/">
              Home
            </NavLink>
            <NavLink className="nav-link" to="/reports">
              Reports
            </NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </div>
  );
};

export default App;
