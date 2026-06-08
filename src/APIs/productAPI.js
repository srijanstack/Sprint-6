import api from "../Utils/axiosConfig";

export async function fetchProducts() {
    try {
        const res = await api.get('https://dummyjson.com/products');
        return res.data
    } catch (err) {
        console.error(err)
    }
}