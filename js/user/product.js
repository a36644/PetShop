import { getProducts } from "../api.js";
import { formatCurrency } from "../utils.js";

const PAGE_SIZE = 8;
let currentPage = 1;
let categoryProducts = [];

export function initProduct() {
    const list = document.querySelector(".prd-list");
    if (!list) return;

    const currentEl = document.querySelector(".page-controller__current");
    const totalEl = document.querySelector(".page-controller__total");
    const prevBtn = document.querySelector(".previous-page");
    const nextBtn = document.querySelector(".next-page");

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    const titleEl = document.querySelector(".content-title");
    if (titleEl) titleEl.innerHTML = category;

    getProducts().then(products => {
        categoryProducts = products.filter(p => p.category === category);
        const totalPage = Math.ceil(categoryProducts.length / PAGE_SIZE);

        totalEl.innerText = totalPage;
        renderProducts();
        updateController();

        prevBtn.onclick = e => {
            e.preventDefault();
            if (currentPage > 1) {
                currentPage--;
                renderProducts();
                updateController();
            }
        };

        nextBtn.onclick = e => {
            e.preventDefault();
            if (currentPage < totalPage) {
                currentPage++;
                renderProducts();
                updateController();
            }
        };
    });

    function renderProducts() {
        const start = (currentPage - 1) * PAGE_SIZE;
        const end = start + PAGE_SIZE;

        const pageItems = categoryProducts.slice(start, end);

        list.innerHTML = pageItems.map(p => `
            <li title="${p.name}">
                <a href="./product-detail.html?id=${p.id}">
                    <div class="san-pham">
                        <img class="img-san-pham" src="/image/imgDanhMuc/${p.image}" alt="">
                    </div>
                    <div class="block-name-price">
                        <h2 class="prd-name">${p.name}</h2>
                        <p class="prd-price">${formatCurrency(p.price)}</p>
                    </div>
                </a>
            </li>
        `).join("");
    }

    function updateController() {
        currentEl.innerText = currentPage;
        prevBtn.style.opacity = currentPage === 1 ? "0.4" : "1";
        nextBtn.style.opacity =
            currentPage === Math.ceil(categoryProducts.length / PAGE_SIZE)
                ? "0.4"
                : "1";
    }
}
