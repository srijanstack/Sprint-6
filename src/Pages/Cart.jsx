import { XIcon } from "lucide-react";
import {  useContext, useEffect, useMemo, useState } from "react";
import { CartContext } from "../Contexts/CartContext";
import { fetchProductDetail } from "../APIs/productAPI";
import EmptyCart from "../Components/NoCart";
import Loader from "../Components/Loader";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const { cart, setCart } = useContext(CartContext);

  useEffect(() => {
    async function getCartProducts() {
      setLoading(true);
      const promises = Object.keys(cart).map((i) => fetchProductDetail(i));
      const responseProducts = await Promise.all(promises);
      setProducts(responseProducts);
      setLoading(false);
    }
    getCartProducts();
  }, [cart]);

  const deleteItem = (id) => {
    const updatedCart = { ...cart };
    delete updatedCart[id];
    setCart(updatedCart);
  };

  const totalDiscount = useMemo(() => {
    return products
      .reduce((a, c) => {
        return a + (c.price * c.discountPercentage) / 100;
      }, 0)
      .toFixed(2);
  }, [products]);

  const cartTotal = useMemo(() => {
    return products.reduce((a, c) => {
      return a + c.price * cart[c.id];
    }, 0);
  }, [products, cart]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : products.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="p-4 bg-white border border-gray-200 rounded-lg flex flex-col">
          <div className="w-250 p-2 flex border border-gray-300 rounded-t-md text-lg font-medium">
            <div className=" text-center w-1/2">
              <h1>Product</h1>
            </div>
            <div className="flex justify-around w-1/2">
              <p>Price</p>
              <p>Quantity</p>
              <p>Total</p>
            </div>
          </div>
          {products.map((i) => (
            <Item
              item={i}
              key={i.id}
              quant={cart[i.id]}
              deleteItem={deleteItem}
            />
          ))}
          <Checkout discount={totalDiscount} cartTotal={cartTotal} />
        </div>
      )}
    </>
  );
}

function Item({ item, quant, deleteItem }) {
  return (
    <>
      <div className="w-250 flex border-l border-r border-b border-gray-300 p-1 font-medium items-center">
        <div className="flex justify-around w-1/2 text-red-500 ">
          <button
            className="rounded-[50%] p-1 border border-gray-200 cursor-pointer"
            onClick={() => deleteItem(item.id)}
          >
            <XIcon size={18} />
          </button>
          <img
            src={item.thumbnail}
            alt={item.title}
            className="h-8 w-8 rounded-[50%] border border-gray-500"
            loading="lazy"
          />
          <h1>{item.title}</h1>
        </div>
        <div className="flex justify-around w-1/2">
          <p>{item.price}</p>
          <p>{quant}</p>
          <p>{(quant * item.price).toFixed(2)}</p>
        </div>
      </div>
    </>
  );
}

function Checkout({ cartTotal, discount }) {
  const { setCartTotal } = useContext(CartContext);
  const navigate = useNavigate()
  useEffect(() => {
    setCartTotal(cartTotal - discount);
    console.log("set cart total", cartTotal - discount)
  }, [cartTotal, discount, setCartTotal]);

  return (
    <>
      <div className="my-2 border w-fit rounded-b-md border-gray-300 flex flex-col  px-5 py-3 gap-2 text-lg font-medium self-end">
        <h1>
          SubTotal: <span className="text-red-500">{`${cartTotal}`} </span>
        </h1>
        <h1>
          Discount: <span className="text-red-500">{`${discount}`} </span>
        </h1>
        <h1>
          Total:{" "}
          <span className="text-red-500">{`${(cartTotal - discount).toFixed(2)}`}</span>{" "}
        </h1>
        <button className="w-30 h-10 text-md font-normal bg-red-500 text-white rounded-md" onClick={()=>navigate("/checkout")}>
          Checkout
        </button>
      </div>
    </>
  );
}

export default Cart;
