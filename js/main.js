import { initHeader } from "../components/header.js";
import { initHome} from "./user/home.js"
import { initProductDetail } from "./user/product-detail.js";
import { initCart } from "./user/cart.js";
import { initCheckout, initCheckoutForm } from "./user/checkout.js";
import { initProduct } from "./user/product.js";
import { initRegister } from "./user/register.js";
import { initLogin } from "./user/login.js";

fetch("/components/header.html")
    .then(res => res.text())
    .then(html => {
        document.querySelector("header").innerHTML = html;
        initHeader(); // 👈 CHÌA KHÓA
    });

fetch("/components/footer.html")
    .then(res => res.text())
    .then(html => {
        document.querySelector("footer").innerHTML = html;
    });
initHome()
initProductDetail()
initCart()
initCheckout()
initCheckoutForm()
initProduct()
initRegister()
initLogin()
