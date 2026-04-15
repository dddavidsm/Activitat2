import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './src/Home';
import About from './src/About';
import RegisterForm from './RegisterForm';
import RegisterFormHook from './src/RegisterFormHook';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Web Demo</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About Us</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/register1">Register 1</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/register2">Register 2</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/register1" element={<RegisterForm />} />
          <Route path="/register2" element={<RegisterFormHook />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
