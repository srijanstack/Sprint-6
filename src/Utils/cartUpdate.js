export function setCartLocalStorage(cart) {
    console.log(cart)
    localStorage.setItem("cart", JSON.stringify(cart))
}

export function getCartLocalStorage() {
    const cart = localStorage.getItem("cart")
    return JSON.parse(cart)
}