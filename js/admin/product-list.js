import { getProducts, deleteProduct, addProduct, getProductById } from "../api.js";
import { formatCurrency } from "../utils.js";

let currentPage = 1;
const pageSize = 9;
let allProducts = [];

/* ================= INIT ================= */
export function initProductList() {
    const table = document.querySelector(".table-products");
    if (!table) return;

    // ===== MODAL =====
    const modalAdd = document.getElementById("productModalAdd");
    const modalEdit = document.getElementById("productModalEdit");

    document.addEventListener("click", e => {
        // mở modal
        if (e.target.classList.contains("btn-add-prd")) {
            modalAdd.classList.add("show");
        }

        if(e.target.classList.contains("btn-update")) {
            modalEdit.classList.add("show");
        }

        // đóng modal
        if (e.target.classList.contains("close")) {
            closeModal(modalAdd);
        }


        // phân trang
        if (e.target.closest(".pagination button")) {
            handlePagination(e);
        }
    });

    // load data
    getProducts().then(products => {
        allProducts = products;
        currentPage = 1;
        loadPage(1);
    });

    // validate + add
    initFormAdd(modalAdd);
    initFormEdit(modalEdit)
}

// xóa sản phẩm
document.addEventListener("click", async (e) => {
    if (!e.target.classList.contains("btn-remove")) return;

    const id = e.target.dataset.id;
    const isConfirm = confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (!isConfirm) return;

    await deleteProduct(id);
    allProducts = allProducts.filter(p => p.id != id);
    loadPage(currentPage);
});

// sửa sản phẩm


/* ================= TABLE ================= */
function renderTable(products) {
    const listPrd = document.querySelector(".product-list");
    if (!listPrd) return;

    listPrd.innerHTML = products.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>
                <div class="product-column">
                    <img class="img-table" src="/image/imgSanPham/${p.image}">
                    <span>${p.name}</span>
                </div>
            </td>
            <td>${p.category}</td>
            <td>${formatCurrency(p.price)}</td>
            <td>${p.stock}</td>
            <td>${p.sold}</td>
            <td>${renderStatus(p.status)}</td>
            <td>26/01/2026</td>
            <td>
                <button class="btn-update" data-id="${p.id}">Sửa</button>
                <button class="btn-remove" data-id="${p.id}">Xóa</button>
            </td>
        </tr>
    `).join("");
}

/* ================= PAGINATION ================= */
function renderPagination(totalItems) {
    const pagination = document.querySelector(".pagination");
    if (!pagination) return;

    const totalPages = Math.ceil(totalItems / pageSize);

    let html = `
        <button ${currentPage === 1 ? "disabled" : ""} data-page="prev">Prev</button>
    `;

    for (let i = 1; i <= totalPages; i++) {
        html += `
            <button class="${i === currentPage ? "active" : ""}" data-page="${i}">
                ${i}
            </button>
        `;
    }

    html += `
        <button ${currentPage === totalPages ? "disabled" : ""} data-page="next">Next</button>
    `;

    pagination.innerHTML = html;
}

function loadPage(page) {
    currentPage = page;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    renderTable(allProducts.slice(start, end));
    renderPagination(allProducts.length);
}

function handlePagination(e) {
    const page = e.target.dataset.page;
    const totalPages = Math.ceil(allProducts.length / pageSize);

    if (page === "prev" && currentPage > 1) loadPage(currentPage - 1);
    else if (page === "next" && currentPage < totalPages) loadPage(currentPage + 1);
    else if (!isNaN(page)) loadPage(Number(page));
}

/* ================= DELETE ================= */
async function handleDelete(e) {
    const id = e.target.dataset.id;
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;

    await deleteProduct(id);
    allProducts = allProducts.filter(p => p.id != id);
    loadPage(currentPage);
}

/* ================= STATUS ================= */
function renderStatus(status) {
    const map = {
        active: "Đang bán",
        out_of_stock: "Hết hàng",
        inactive: "Ngừng kinh doanh",
    };
    return `<span class="status ${status}">${map[status]}</span>`;
}

/* ================= MODAL ================= */
function closeModal(modal) {
    modal.classList.remove("show");
    modal.querySelectorAll(".error").forEach(e => e.innerHTML = "");
    modal.querySelectorAll("input, select").forEach(e => e.value = "");
}

/* ================= FORM ADD ================= */
function initFormAdd(modal) {
    const btnAdd = modal.querySelector(".btn-add");

    const inpName = modal.querySelector("input[name=product-name]");
    const inpPrice = modal.querySelector("input[name=product-price]");
    const inpStock = modal.querySelector("input[name=product-stock]");
    const inpImage = modal.querySelector("input[name=product-image]");
    const inpDesc = modal.querySelector("input[name=product-descreption]");
    const slCategory = modal.querySelector("select[name=product-category]");
    const slStatus = modal.querySelector("select[name=product-status]");

    inpName.addEventListener("blur", () => {
        isEmpty(inpName)
    })
    inpPrice.addEventListener("blur", () => {
        isNumber(inpPrice)
    })
    inpStock.addEventListener("blur", () => {
        isNumber(inpStock)
    })
    inpImage.addEventListener("change", () => {
        checkImageHas(inpImage)
    })
    slCategory.addEventListener("blur", () => {
        isEmpty(slCategory)
    })
    slStatus.addEventListener("blur", () => {
        isEmpty(slStatus)
    })
    inpDesc.addEventListener("blur", () => {
        isEmpty(inpDesc)
    })

    btnAdd.onclick = async () => {
        if (
            !isEmpty(inpName) |
            !isEmpty(slCategory) |
            !isEmpty(slStatus) |
            !isNumber(inpPrice) |
            !isNumber(inpStock) |
            !checkImageHas(inpImage) |
            !isEmpty(inpDesc)
        ) return;

        const data = {
            name: inpName.value,
            description: inpDesc.value,
            price: Number(inpPrice.value),
            image: inpImage.files[0].name,
            category: slCategory.options[slCategory.selectedIndex].text,
            stock: Number(inpStock.value),
            sold: 0,
            status: slStatus.value
        };

        await addProduct(data);
        alert("Thêm sản phẩm thành công");
        closeModal(modal);
        initProductList();
    };
}

function initFormEdit(modal) {
    document.addEventListener("click", e => {
        if (!e.target.classList.contains("btn-update")) return;
        const id = e.target.dataset.id
        const prdName = modal.querySelector(".product-name")
        const prdCategory = modal.querySelector(".product-category")
        const prdStatus = modal.querySelector(".product-status")
        const prdPrice = modal.querySelector(".product-price")
        const prdStock = modal.querySelector(".product-stock")
        const prdImage = modal.querySelector(".product-image")
        const prdDesc = modal.querySelector(".product-descreption")

        getProductById(id).then(product => {
            prdName.value = product.name
            prdCategory.value = product.category
            prdStatus.value = product.status
            prdPrice.value = product.price
            prdStock.value = product.stock
            prdDesc.value = product.description
            // prdImage.files[0].name = product.image
        })

    })
}

/* ================= VALIDATE ================= */
function isEmpty(el) {
    if (!el.value.trim()) {
        el.parentElement.querySelector(".error").innerText = "Không được bỏ trống";
        return false;
    }
    el.parentElement.querySelector(".error").innerText = "";
    return true;
}

function isNumber(el) {
    if (!/^\d+$/.test(el.value)) {
        el.parentElement.querySelector(".error").innerText = "Phải là số";
        return false;
    }
    el.parentElement.querySelector(".error").innerText = "";
    return true;
}

function checkImageHas(el) {
    if (!el.files.length) {
        el.parentElement.querySelector(".error").innerText = "Vui lòng chọn ảnh";
        return false;
    }
    el.parentElement.querySelector(".error").innerText = "";
    return true;
}
