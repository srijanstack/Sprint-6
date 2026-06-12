import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import ProductList from "./Pages/ProductList";
import ProductDetail from "./Pages/ProductDetail";
import { useState } from "react";
import { CartContext } from "./Contexts/CartContext";
import { getCartLocalStorage } from "./Utils/cartUpdate";
import Cart from "./Pages/Cart";
import { setCartLocalStorage } from "./Utils/cartUpdate";
import LogInPage from "./Pages/Login";
import { UserContext } from "./Contexts/UserContext";
import AuthRoute from "./Routes/AuthRoute";
import Checkout from "./Pages/Checkout";
import ErrorRoute from "./Components/ErrorRoute.jsx";
import Footer from "./Components/Footer.jsx";

function App() {
  const [cart, setCart] = useState(() => {
    const data = getCartLocalStorage() || {};
    return data;
  });

  const [cartTotal, setCartTotal] = useState(0);

  const [user, setUser] = useState(() => {
    const user = JSON.parse(localStorage.getItem("user")) || {
      username: "",
      auth: "GUEST",
    };
    return user;
  });

  const setUserLocalStorage = (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  };

  const setLocalStorageCart = (cart) => {
    setCart(cart);
    setCartLocalStorage(cart);
  };

  return (
    <>
      <BrowserRouter>
        <CartContext.Provider
          value={{
            cart,
            setCart: setLocalStorageCart,
            cartTotal,
            setCartTotal,
          }}
        >
          <UserContext.Provider value={{ setUser: setUserLocalStorage, user }}>
            <Header />
            <main className="p-10 grid items-center justify-center bg-gray-50 min-h-screen">
              <Routes>
                <Route path="/products" element={<ProductList />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<LogInPage />} />
                <Route path="/checkout" element={<AuthRoute><Checkout/></AuthRoute>} />
                <Route path="*" element={<ErrorRoute/>}/>
              </Routes>
            </main>
            <Footer/>
          </UserContext.Provider>
        </CartContext.Provider>
      </BrowserRouter>
    </>
  );
}

export default App;
