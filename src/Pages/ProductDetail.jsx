import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { fetchProductDetail } from "../APIs/productAPI";
import { Plus, Minus } from "lucide-react";
import Loader from "../Components/Loader";
import { CartContext } from "../Contexts/CartContext";

function ProductDetail() {
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams();
  const { cart, setCart } = useContext(CartContext);

  useEffect(() => {
    async function getProduct() {
      const data = await fetchProductDetail(id);
      if (data) setProduct(data);
    }

    getProduct();
  }, [id]);


  function addToCart() {
    const newCart = {...cart,   [id]: quantity};
     setCart(newCart);
  }

  const handleInputChange = (e) => {
    const val = parseInt(e.target.value, 10);

    if (isNaN(val)) {
      setQuantity("");
      return;
    }

    if (val >= 1 && val <= 99) {
      setQuantity(val);
    }
  };

  if (!product) return <Loader />;

  return (
    <>
      <div className="rounded-xl border-gray-300 bg-white px-6 py-4 h-110 w-300 flex gap-3 items-center">
        <img
          src={product.images[0]}
          alt={product.title}
          className="h-full w-1/2 rounded-lg"
        />
        <div className="flex flex-col gap-4">
          <section className="">
            <h1 className="text-2xl font-semibold">{product.title}</h1>
            <p className="text-sm text-gray-400">{product.description}</p>
            <p className="text-sm text-red-500 font-bold">{`$${product.price}`}</p>
            <p className="text-sm text-green-500 font-bold">In Stock</p>
          </section>
          <div className="flex gap-2">
            <button
              onClick={() =>
                setQuantity((prev) => (prev > 1 ? prev - 1 : prev))
              }
            >
              <Minus size={20} className="text-gray-500 cursor-pointer" />
            </button>
            <input
              type="number"
              max={99}
              min={1}
              className="p-1 w-12 border border-gray-300 rounded-xl"
              value={quantity}
              onChange={(e) => handleInputChange(e)}
            />
            <button
              onClick={() =>
                setQuantity((prev) => (prev < 99 ? prev + 1 : prev))
              }
            >
              <Plus size={20} className="text-gray-500 cursor-pointer" />
            </button>
          </div>
          <button
            className="p-3 text-white rounded-lg bg-red-500 w-40 cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95"
            onClick={addToCart}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductDetail;
