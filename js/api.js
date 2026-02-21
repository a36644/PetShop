// const API_URL = "http://localhost:3000/products"

// export async function getProducts() {
//     const res = await fetch(API_URL)
//     return res.json()
// }  

// export async function getProductById(id) {
//     const res = await fetch(`${API_URL}/${id}`)
//     return res.json()
// }

const API_PRODUCT = "http://localhost:3000/products"
const API_CART = "http://localhost:3000/cart"
const API_USER = "http://localhost:3000/user"

export function getProducts() {
    return fetch(API_PRODUCT)
        .then(res => res.json())
}

export function getProductById(id) {
    return fetch(`${API_PRODUCT}/${id}`)
        .then(res => res.json())
}

export function addProduct(data) {
    return fetch(API_PRODUCT, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(data)
    }).then(res => res.json())
}

export function updateProduct(id, data) {
    return fetch(`${API_PRODUCT}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(data)
    }).then(res =>res.json())
}

export function deleteProduct(id) {
    return fetch(`${API_PRODUCT}/${id}`, {
        method: 'DELETE'
    }).then(res => res.json())
}

export function getCart() {
    return fetch(API_CART)
        .then(res => res.json())
}

export function updateCart(id, data) {
    return fetch(`${API_CART}/${id}`, {
        method: 'PATCH',
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(data)
    }).then(res => res.json())
}

export function removeCart(id) {
    return fetch(`${API_CART}/${id}`, {
        method: "DELETE",
    }).then(res => res.json())
}

export function addToCart(data) {
    return fetch(API_CART, {
        method: "POST",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify(data)
    }).then(res => res.json())
}

export function getUser() {
    return fetch(API_USER)
        .then(res => res.json())
}

export function createUser(data) {
    return fetch(API_USER, {
        method: "POST",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify(data)
    }).then(res => res.json())
}