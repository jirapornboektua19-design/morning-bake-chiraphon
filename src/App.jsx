
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Products from './pages/Products.jsx'
import About from './pages/About'
import NotFound from './pages/NotFound'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <MainLayout><Home /></MainLayout>
        } />

        <Route path="/products" element={
          <MainLayout><Products /></MainLayout>
        } />

        <Route path="/about" element={
          <MainLayout><About /></MainLayout>
        } />

        <Route path="*" element={
          <MainLayout><NotFound /></MainLayout>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
