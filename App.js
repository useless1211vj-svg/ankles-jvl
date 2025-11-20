import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import { useState } from 'react';
import{ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Cart from './pages/Cart';



function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <div className="page-container">   {/* <-- MAIN WRAPPER */}
      <div className="content-wrap">    {/* <-- CONTENT (pushes footer down) */}
        <Router>
          <ToastContainer theme='dark' position='bottom-left' />
          <Header cartItems={cartItems} />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail cartItems={cartItems} setCartItems={setCartItems} />} />
            <Route path="/cart" element={<Cart cartItems={cartItems} setCartItems={setCartItems} />} />
          </Routes>
        </Router>
      </div>

      <Footer />   {/* <-- Footer stays bottom always */}
    </div>
  );
}


export default App;
