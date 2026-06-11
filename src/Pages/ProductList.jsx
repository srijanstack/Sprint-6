import { useEffect, useState } from "react";
import Card from "../Components/Card";
import { fetchProducts } from "../APIs/productAPI";
import Loader from "../Components/Loader";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function getProducts() {
      const data = await fetchProducts();
      if (data && data.products) {
        setProducts(data.products);
      }
    }
    getProducts();
  }, []);

  

  if (products.length === 0) return <Loader />;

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

export default ProductList;
