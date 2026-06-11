import { Link} from "react-router-dom";
import CartIcon from "./CartIcon";

export default function Header() {;
  return (
    <>
      <header className="h-22 border-b bg-slate-800 flex items-end justify-between px-10 p-2">
        <Link to={"/products"} className="text-3xl font-bold text-white">THE SHOP</Link>
        <CartIcon/>
      </header>
    </>
  );
}
