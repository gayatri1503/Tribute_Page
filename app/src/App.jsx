import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './Pages/Home';
import Biography from './Pages/Biography';
import Works from './Pages/Works';
import Quotes from './Pages/Quotes';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/biography" element={<Biography />} />
            <Route path="/works" element={<Works />} />
            <Route path="/quotes" element={<Quotes />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;