import React from 'react'
import {Routes, Route } from 'react-router-dom'
import Header from './components/Header';
import Footer from './components/Footer';
import Certificate from './pages/Certificate';
import Education from './pages/Education';
import Projects from './pages/Projects';
import Details from './pages/Details';
import SkillList from './pages/SkillList';
function App() {
  return (
   <>
     <Header />
    <Routes>
      <Route path="/skills" element={<SkillList />} />
      <Route path="/certificate" element={<Certificate />} />
      <Route path="/education" element={<Education/>} />
      <Route path="/projects" element={<Projects/>} />
      <Route path="/details" element={<Details/>} />
    </Routes>  
    <Footer />

    </>
  );
}
export default App
