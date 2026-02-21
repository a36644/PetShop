import { getCart, updateCart, removeCart } from "../api.js";
import { formatCurrency } from "../utils.js";

export function initCart() {
    var list = document.querySelector(".list-prd")
    var tong = document.querySelector(".total-num")
    if (!list) return;

    getCart().then(products => {
        console.log(products)
        if (products.length === 0) {
            return list.innerHTML = "<div class='empty'>Giỏ hàng trống  </div>"
        }
        var tongHD = products.reduce((tong, p) => {
            if (p.check === false) return tong
            return tong + p.price * p.quantity
        }, 0)
        var product = products.map(p => {
            return `
                <li class="prd">
                    <div class="flex prd-checkbox">
                        <input type="checkbox" class="inp-check" data-id="${p.id}" ${p.check ? "checked" : ""}>
                    </div>
                    <div class="div-img">
                        <a href="./product-detail.html?id=${p.productId}"><img src="../../image/imgSanPham/${p.image}" alt="anh sp"></a>
                    </div>
                    <div class="div-mid">
                        <a class="prd-name-cart" href="./product-detail.html?id=${p.productId}">${p.name}</a>
                        <span class="prd-price-cart">${formatCurrency(p.price)}</span>
                    </div>
                    <div class="div-total">
                        <p class="prd-total">${formatCurrency(p.price * p.quantity)}</p>
                        <div style='margin-bottom: 10px'>
                            <button type="button" class="btn-sub" onclick="subOneQuantity(${p.id})">-</button>
                            <input class="inp-quantity" type="text" data-id="${p.id}" value="${p.quantity}">
                            <button type="button" class="btn-add" onclick="addOneQuantity(${p.id})">+</button>
                        </div>
                        <div style='display: flex; justify-content: right;'>
                            <button class="remove" data-id="${p.id}">Xóa</button>
                        </div>
                    </div>
                </li>
            `
        })
        list.innerHTML = product.join("")
        tong.innerHTML = formatCurrency(tongHD)


    })
    list.addEventListener("change", function (e) {
        if (e.target.classList.contains("inp-check")) {
            const id = Number(e.target.dataset.id)
            const checked = e.target.checked
            updateCart(id, { check: checked })
        }
    })

    list.addEventListener("change", function (e) {
        if (e.target.classList.contains("inp-quantity")) {
            const id = Number(e.target.dataset.id)
            const quantity = Number(e.target.value)
            if (quantity < 1 || !isFinite(quantity)) {
                alert("Số lượng không hợp lệ")
                return
            }
            updateCart(id, { quantity: quantity })
        }
    })

    list.addEventListener("click", function (e) {
        if (e.target.classList.contains("remove")) {
            const id = Number(e.target.dataset.id)
            if (confirm("Bạn có muốn xóa sản phẩm này không?"))
                removeCart(id)
        }
    })
}



window.addOneQuantity = function (id) {
    getCart().then(products => {
        var product = products.find(p => p.id === id)
        updateCart(id, {
            quantity: product.quantity + 1
        })
    })
}

window.subOneQuantity = function (id) {
    getCart().then(products => {
        var product = products.find(p => p.id === id)
        if (product.quantity > 1) {
            updateCart(id, {
                quantity: product.quantity - 1
            })
        }
        if (product.quantity === 1) {
            if (confirm("Bạn có muốn xóa sản phẩm này không?")) {
                removeCart(id)
            }
        }
    })
}

