import { getCart, removeCart } from "../api.js";
import { formatCurrency } from "../utils.js";

export function initCheckout() {
    const list = document.querySelector(".review-product")
    const subTotal = document.querySelector(".subtotal")
    const shipping = document.querySelector(".shipping")
    const discount = document.querySelector(".discount")
    const cost = document.querySelector(".cost")
    if (!list) return;

    getCart().then(products => {
        const checkoutPrd = products.filter(p => p.check === true)
        if (checkoutPrd.length === 0) {
            list.innerHTML = "Chưa có sản phẩm nào"
        }
        else {
            list.innerHTML = checkoutPrd.map(p => {
                return `
                <li>
                    <div>
                        <img class="product-image" src="/image/imgSanPham/${p.image}" alt="Eg1:">
                    </div>
                    <div class="product-info">
                        <div>
                            <p class="review-name">${p.name}</p>
                            <p class="review-quantity">x${p.quantity}</p>
                        </div>
                        <p class="review-sum">${formatCurrency(p.price * p.quantity)}</p>
                    </div>
                </li>
            `
            }).join("")
        }
        const tong = checkoutPrd.reduce((tong, p) => {
            return tong + p.price * p.quantity
        }, 0)
        subTotal.innerHTML = formatCurrency(tong)
        shipping.innerHTML = formatCurrency(15000);
        discount.innerHTML = "-" + formatCurrency(tong / 10)
        cost.innerHTML = formatCurrency(tong + 15000 - tong / 10)
    })
}

export function initCheckoutForm() {
    const nameInp = document.querySelector("input[name='name']");
    if (!nameInp) return;

    const nameErr = nameInp.parentElement.querySelector(".error-block");
    const emailInp = document.querySelector("input[name='email']");
    const emailErr = emailInp.parentElement.querySelector(".error-block");
    const phoneInp = document.querySelector("input[name='phone-number']");
    const phoneErr = phoneInp.parentElement.querySelector(".error-block");
    const countrySelect = document.querySelector("select[name='country']");
    const countryErr = countrySelect.parentElement.querySelector(".error-block");
    const addressInp = document.querySelector("input[name='address']");
    const addressErr =  addressInp.parentElement.querySelector(".error-block")
    const termsChechbox = document.querySelector("input[name='agree']")
    const paynowBtn = document.querySelector(".pay-now-btn");
    function isRequire(input, error) {
        if (!input.value.trim()) {
            error.innerHTML = "Trường này không được bỏ trống";
            return false;
        }
        error.innerHTML = "";
        return true;
    }

    function isEmail(input, error) {
        const regexEmail =
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!input.value.trim()) {
            error.innerHTML = "Trường này không được bỏ trống";
            return false;
        }
        if (!regexEmail.test(input.value.trim())) {
            error.innerHTML = "Email không hợp lệ";
            return false;
        }
        error.innerHTML = "";
        return true;
    }

    function isPhoneNumber(input, error) {
        const regexPhone =
            /(03|05|07|08|09|01[2|6|8|9])[0-9]{8}\b/;
        if (!input.value.trim()) {
            error.innerHTML = "Trường này không được bỏ trống";
            return false;
        }
        if (!regexPhone.test(input.value.trim())) {
            error.innerHTML = "Số điện thoại không hợp lệ";
            return false;
        }
        error.innerHTML = "";
        return true;
    }

    function checked(checkbox) {
        if(checkbox.checked === false) {
            checkbox.style.borderColor = "red";
            return false
        }
    }

    nameInp.oninput = () => nameErr.innerHTML = "";
    emailInp.oninput = () => emailErr.innerHTML = "";
    phoneInp.oninput = () => phoneErr.innerHTML = "";
    countrySelect.onchange = () => countryErr.innerHTML = "";
    addressErr.oninput = () => addressErr.innerHTML = "";

    nameInp.onblur = () => isRequire(nameInp, nameErr);
    emailInp.onblur = () => isEmail(emailInp, emailErr);
    phoneInp.onblur = () => isPhoneNumber(phoneInp, phoneErr);
    countrySelect.onblur = () => isRequire(countrySelect, countryErr);
    addressInp.onblur = () => isRequire(addressInp, addressErr)

    paynowBtn.onclick = () => {
        const isValid =
            isRequire(nameInp, nameErr) &
            isEmail(emailInp, emailErr) &
            isPhoneNumber(phoneInp, phoneErr) &
            isRequire(countrySelect, countryErr);
            isRequire(addressInp, addressErr)
            checked(termsChechbox)
        if (isValid) {
            alert("Thanh toán thành công 🎉");
            getCart().then(products => {
                const buyItem = products.filter(p => p.check === true)
                buyItem.map(p => {
                    removeCart(p.id)
                })
            })
        }
    };
}