import { initSidebar } from "./sidebar.js";
import { initHeaderAdmin } from "./header.js";
import { initProductList } from "./product-list.js"

initSidebar()
initHeaderAdmin()

const content = document.querySelector("#admin-content");

export function loadContent(page) {
    fetch(`/pages/admin/contents/${page}.html`)
        .then(res => res.text())
        .then(html => {
            content.innerHTML = html;

            // ⭐ init JS theo page
            if (page === "product-list") {
                initProductList();
            } else if (page === "product-category") {
                initCategory();
            }
        });
}

initSidebar().then(() => {
    loadContent("product-list"); // mặc định
});
