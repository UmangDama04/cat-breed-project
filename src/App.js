import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Compare from './pages/Compare';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  // Load compare list from local storage
  const [compareList, setCompareList] = useState(() => {
    try {
      const saved = localStorage.getItem('cat_compare_list');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Save compare list to local storage
  useEffect(() => {
    try {
      localStorage.setItem('cat_compare_list', JSON.stringify(compareList));
    } catch (e) {
      console.error('Failed to save comparison list:', e);
    }
  }, [compareList]);

  // Toggle breed in compare list (max 2)
  const handleToggleCompare = (breed) => {
    setCompareList((prev) => {
      const exists = prev.some((b) => b.id === breed.id);
      if (exists) {
        return prev.filter((b) => b.id !== breed.id);
      } else {
        if (prev.length >= 2) {
          // Replace second breed if already 2 selected
          return [prev[0], breed];
        }
        return [...prev, breed];
      }
    });
  };

  const handleRemoveFromCompare = (breedId) => {
    setCompareList((prev) => prev.filter((b) => b.id !== breedId));
  };

  return (
    <Router>
      <Navbar compareCount={compareList.length} />
      <main className="flex-grow-1">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                compareList={compareList}
                onToggleCompare={handleToggleCompare}
              />
            }
          />
          <Route
            path="/explore"
            element={
              <Explore
                compareList={compareList}
                onToggleCompare={handleToggleCompare}
              />
            }
          />
          <Route
            path="/compare"
            element={
              <Compare
                compareList={compareList}
                onRemoveFromCompare={handleRemoveFromCompare}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
