import { useNavigate } from "react-router-dom";

function ErrorRoute() {
  const navigate = useNavigate();
  return (
    <div className="m-20 bg-white p-4 rounded-lg border border-gray-400 text-center">
      <h1 className="text-2xl font-medium">Sorry this page is not available </h1>
      <button onClick={()=>navigate("/product")} className="mt-3 p-2 w-60 rounded-lg bg-red-500 text-white">Go to products</button>
    </div>
  );
}

export default ErrorRoute;
