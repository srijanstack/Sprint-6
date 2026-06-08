function Card({product}){
    return(<>
        <div className="p-2 flex flex-col  rounded-lg shadow-sm hover:shadow-lg shadow-red-100 transition-all duration-300 hover:scale-105 cursor-pointer">
            <img loading="lazy" src={product.images[0]} className="h-70" alt={product.title} />
            <h1 className="text-lg font-semibold">{product.title}</h1>
            <p className="text-md font-medium text-red-500">{`$${product.price}`}</p>
        </div>
    </>)
}

export default Card;