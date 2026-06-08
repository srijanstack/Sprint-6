import { useEffect, useState } from "react";
import Card from "./Card";
import { fetchProducts } from "../APIs/productAPI";

function Main() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState([]);
  
  useEffect(() => {
    async function getProducts() {
      const data = await fetchProducts();
      if (!data) console.error("No Data");
      console.log(data);
      setProducts(data.products);
    }
    getProducts();
  }, []);

  return (
    <>
      <div className="p-4 rounded-lg border border-gray-300 grid bg-white grid-cols-4 gap-4">
        {products.map((p) => (
          <Card key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}

export default Main;
