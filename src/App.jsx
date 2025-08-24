import React from 'react'
import LandingPage from './DivyaHarika/pages/LandingPage'
import { Routes, Route } from 'react-router-dom';
import './App.css'
import ProductMenu from './DivyaHarika/components/ProductMenu';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/products/:firmId/:firmName' element={<ProductMenu />} />
      </Routes>
    </div>
  )
}

export default App

