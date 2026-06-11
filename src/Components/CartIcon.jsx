import { ShoppingCart } from "lucide-react";
import { useContext, useMemo } from "react";
import { CartContext } from "../Contexts/CartContext";

function CartIcon() {
  const { cart } = useContext(CartContext);
  const cartValue = Object.values(cart);
  const cartCount = useMemo(
    () => cartValue.reduce((a, c) => a + c, 0),
    [cartValue],
  );
  return (
    <>
      <div className="h-12 w-12  border border-gray-400 rounded-[50%] text-white cursor-pointer ml-20 flex items-center justify-center relative">
        <span className="absolute -top-1 ">{cartCount}</span>
        <ShoppingCart />
      </div>
    </>
  );
}

export default CartIcon;
