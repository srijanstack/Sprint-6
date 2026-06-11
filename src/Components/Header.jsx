import CartIcon from "./CartIcon";

export default function Header() {
  return (
    <>
      <header className="h-22 border-b bg-slate-800 flex items-end justify-between px-10 p-2">
        <h1 className="text-3xl font-bold text-white">THE SHOP</h1>
        <CartIcon/>
      </header>
    </>
  );
}
