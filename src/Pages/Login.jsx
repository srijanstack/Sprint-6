import { Lock, User2 } from "lucide-react";
import { useContext, useState } from "react";
import { UserContext } from "../Contexts/UserContext";

function LogInPage() {
  const [userName, setUserName] = useState("");
  const { user, setUser } = useContext(UserContext);
  const handleUserSubmit = (e) => {
    const user = {
      username: userName,
      auth: "USER",
    };
    setUser(user);
  };

  const handleGuestSubmit = () => {
    const user = {
      username: "",
      auth: "GUEST",
    };
    setUser(user);
  };

  if (user.auth === "USER")
    return (
      <>
        <div className="m-20 p-4 text-center">
          <h1 className="text-2xl mb-4 font-semibold">{`Log Out User : ${user.username}`}</h1>
          <button className="p-2 rounded-xl font-medium bg-red-500 w-60 text-white cursor-pointer" onClick={handleGuestSubmit}>Log Out</button>
        </div>
      </>
    );
  return (
    <>
      <form
        onSubmit={handleUserSubmit}
        className="flex flex-col gap-8 items-center bg-white p-5 rounded-xl border border-gray-400 mt-10"
      >
        <h1 className="text-4xl font-semibold">Login to checkout</h1>
        <div className="flex gap-2">
          <label htmlFor="">
            <User2 size={32} className="text-red-500" />
          </label>
          <input
            type="text"
            placeholder="username"
            className="h-10 w-60 border-2  p-1 rounded-lg"
            value={userName}
            onChange={(e)=>setUserName(e.target.value)}
            required
          />
        </div>
        <div className="flex gap-2">
          <label htmlFor="">
            <Lock size={32} className="text-red-500" />
          </label>
          <input
            type="password"
            placeholder="password"
            className="h-10 w-60 border-2 p-1 rounded-lg"
            required
          />
        </div>
        <button
          type="submit"
          className=" bg-red-500 w-full text-white p-2 rounded-lg cursor-pointer"
        >
          Log In
        </button>
      </form>

      <hr className="m-10 text-gray-400" />

      <button
        className="bg-white p-2 text-xl rounded-2xl border border-gray-400 cursor-pointer"
        onClick={handleGuestSubmit}
        type="submit"
      >
        Login as a guest
      </button>
    </>
  );
}

export default LogInPage;
