import { ShoppingCart } from "lucide-react"

export default function EmptyCart(){
    return(<>
    <div className="flex flex-col items-center justify-center gap-4 m-20 text-xl text-red-600">
            <ShoppingCart className="text-red-500" size={200}/>
            <h1 className="text-4xl">The Cart is Empty!!!</h1>
            <p>Add items to checkout</p>
    </div>

    </>)
}