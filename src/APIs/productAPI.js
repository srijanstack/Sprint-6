import api from "../Utils/axiosConfig";

export async function fetchProducts() {
    try {
        const res = await api.get('/products');
        return res.data
    } catch (err) {
        console.error(err)
    }
}

export async function fetchProductDetail(id) {
    try {
        const res = await api.get(`/product/${id}`);
        console.log(res.data)
        return res.data
    } catch (err) {
        console.error(err)
    }
}