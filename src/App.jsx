import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import ProductList from "./Components/ProductList";
import ProductDetail from "./Components/ProductDetail";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <main className="p-10 flex items-center justify-center bg-gray-100">
          <Routes>
            <Route path="/products" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="*"/>
          </Routes>
        </main>
      </BrowserRouter>
    </>
  );
}

export default App;
