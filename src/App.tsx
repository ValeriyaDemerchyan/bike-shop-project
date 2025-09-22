import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CartPage } from './pages/CartPage';
import { Navigation } from './components/Navigation';
import './index.css'
import { OrderPage } from './pages/OrderPage';


function App() {
  return (
    <>
    <Navigation />
    <Routes>
      <Route path='/' element={ <HomePage /> }/>
      <Route path='/cart' element={ <CartPage /> }/>
      <Route path='/order' element={ <OrderPage />} />
      </Routes>
      </>
  );
}

export default App;
