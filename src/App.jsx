// Updated App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion'; // Assume framer-motion is installed: npm install framer-motion
import Register from './Registeration/Register';
import Submit from './Registeration/Submit';
import Additional from './Registeration/Additional';

const App = () => {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path='/' element={<Register />} />
          <Route path='/additional' element={<Additional />} />
          <Route path='/submit' element={<Submit />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
};

export default App;