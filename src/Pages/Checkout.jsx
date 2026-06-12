import { useContext, useEffect } from "react";
import { UserContext } from "../Contexts/UserContext";
import { CartContext } from "../Contexts/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { user } = useContext(UserContext);
  const { cartTotal } = useContext(CartContext);
  const navigate = useNavigate();
  useEffect(() => {
    if (cartTotal === 0) return navigate("/cart");
  }, [cartTotal, navigate]);

  return (
    <>
      <div className="m-20 border border-gray-300 rounded-lg p-4 flex flex-col gap-2 font-medium text-2xl items-center">
        <h1 className="">{`Hi, ${user.username} you are ready to checkout`}</h1>
        <h1 className=" text-red-500">{`Your total is $${cartTotal}`}</h1>
        <button className="bg-red-500 w-60 p-2 rounded-2xl text-md text-white">
          Checkout
        </button>
      </div>
    </>
  );
}

export default Checkout;
