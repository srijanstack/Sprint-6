import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import ProductList from "./Pages/ProductList";
import ProductDetail from "./Pages/ProductDetail";
import { useState } from "react";
import { CartContext } from "./Contexts/CartContext";
import { getCartLocalStorage } from "./Utils/cartUpdate";
import Cart from "./Pages/Cart";
import { setCartLocalStorage } from "./Utils/cartUpdate";

function App() {
  const [cart, setCart] = useState(() => {
    const data = getCartLocalStorage() || {};
    return data;
  });
  
  const [cartTotal, setCartTotal] = useState(0)

  const setLocalStorageCart = (cart) => {
    setCart(cart);
    setCartLocalStorage(cart);
  };

  return (
    <>
      <BrowserRouter>
        <CartContext.Provider value={{ cart, setCart: setLocalStorageCart, cartTotal, setCartTotal}}>
          <Header />
          <main className="p-10 flex items-center justify-center bg-gray-50">
            <Routes>
              <Route path="/products" element={<ProductList />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="*" />
            </Routes>
          </main>
        </CartContext.Provider>
      </BrowserRouter>
    </>
  );
}

export default App;
