import { getProducts, addToCart } from "../api.js";
import { getCart, updateCart } from "../api.js";
import { formatCurrency } from "../utils.js";

export function initProductDetail() {
    const container = document.querySelector(".prd-detail-wrapper")
    if (!container) return;

    const params = new URLSearchParams(window.location.search)
    const id = Number(params.get("id"))

    getProducts().then(products => {
        const pr = products.find(p => p.id === id)
        if (!pr) {
            return container.innerHTML = "<div>Sản phẩm không tồn tại</div>"
        }
        container.innerHTML =
            `
                <div class="prd-detail-img">
                    <img class="img-show" src="/image/imgSanPham/${pr.image}" alt="">
                    <div class="img-list">
                        <img src="/image/imgSanPham/${pr.image}" alt="">
                        <img src="/image/imgSanPham/${pr.image}" alt="">
                        <img src="/image/imgSanPham/${pr.image}" alt="">
                    </div>
                </div>
                <div class="prd-detail-text">
                    <h1 class="prd-detail-name max-2lines" title="${pr.name}">${pr.name}</h1>
                    <p class="prd-detail-price">${formatCurrency(pr.price)}</p>
                    <div class="rating">
                        <span class="star filled"><i class="fa-solid fa-star"></i></span>
                        <span class="star filled"><i class="fa-solid fa-star"></i></span>
                        <span class="star filled"><i class="fa-solid fa-star"></i></span>
                        <span class="star filled"><i class="fa-solid fa-star"></i></span>
                        <span class="star"><i class="fa-solid fa-star"></i></span>
                    </div>
                    <div class="decription-short">
                        Cát vệ sinh cho mèo – Maneki Neko 5L là sản phẩm được nhiều tín đồ yêu mèo lựa chọn. Không chỉ bởi đặc
                        tính dễ sử dụng, 100% thành phần tự nhiên, an toàn tuyệt đối cho sức khỏe mèo cưng mà còn bởi sự đa dạng
                        về mùi hương, để bạn có thể tùy thích lựa chọn.
                    </div>
                    <div class="prd-detail-quanlity">
                        <h3 class="quanlity-text">Số lượng</h3>
                        <div class="div-total">
                            <button class="btn-sub">-</button><input class="inp-quanlity" type="text" value="1"><button
                                class="btn-add">+</button>
                        </div>
                    </div>
                    <div class="btn-action">
                        <button class="btn-add-cart">Thêm vào giỏ hàng</button>
                        <button class="btn-buy-now">Mua ngay</button>
                    </div>
                </div>
            `
        setupQuanlity()
        const btnAdd = document.querySelector(".btn-add-cart")
        const quantity = document.querySelector(".inp-quanlity")
        btnAdd.addEventListener("click", function (e) {
            getCart().then(products => {
                const cartItem = products.find(p => p.productId === pr.id)
                if (!cartItem) {
                    const data = {
                        productId: pr.id,
                        name: pr.name,
                        price: pr.price,
                        quantity: Number(quantity.value),
                        image: pr.image,
                        check: true
                    }
                    addToCart(data).then(() => alert("Thêm vào giỏ hàng thành công"))
                }
                else {
                    updateCart(cartItem.id, {
                        quantity: cartItem.quantity + Number(quantity.value)
                    })
                    .then(() => alert("Thêm vào giỏ hàng thành công"))
                }
            })
        })
    })

}

function setupQuanlity() {
    const btnAdd = document.querySelector(".btn-add")
    const btnSub = document.querySelector(".btn-sub")
    const input = document.querySelector(".inp-quanlity")

    btnAdd.onclick = () => {
        input.value = Number(input.value) + 1;
    }

    btnSub.onclick = () => {
        if (Number(input.value) > 1) {
            input.value = Number(input.value) - 1;
        }
    }
}
