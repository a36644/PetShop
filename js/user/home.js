import { getProducts } from "../api.js";
import { formatCurrency } from "../utils.js";

const PAGE_SIZE = 15;
let currentPage = 1;
let allProducts = [];

export function initHome() {
    const list = document.querySelector("#dssp");
    if (!list) return;

    getProducts().then(products => {
        allProducts = products;
        renderProducts();
        renderPagination();
    });

    function renderProducts() {
        const start = (currentPage - 1) * PAGE_SIZE;
        const end = start + PAGE_SIZE;

        const pageProducts = allProducts.slice(start, end);

        list.innerHTML = pageProducts.map(p => `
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

    function renderPagination() {
        const totalPage = Math.ceil(allProducts.length / PAGE_SIZE);
        const pagination = document.querySelector("#pagination");
        if (!pagination) return;

        pagination.innerHTML = "";

        for (let i = 1; i <= totalPage; i++) {
            const btn = document.createElement("button");
            btn.innerText = i;
            btn.className = i === currentPage ? "active" : "";

            btn.onclick = () => {
                currentPage = i;
                renderProducts();
                renderPagination();
            };

            pagination.appendChild(btn);
        }
    }
}
