
const API_URL = "/api/products";

let products = [];

const numberFormatter = new Intl.NumberFormat("fa-IR");
const priceFormatter = new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 2
});

// جلوگیری از تزریق HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// نمایش عدد فارسی
function formatNumber(value) {
    return numberFormatter.format(value);
}

// دریافت محصولات از Backend
async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("دریافت اطلاعات محصولات ناموفق بود.");
        }

        products = await response.json();

        renderProducts();
        updateStatistics();

    } catch (error) {
        console.error(error);

        document.getElementById("product-table").innerHTML =
            `<tr><td colspan="7" class="empty-message">
                دریافت اطلاعات با خطا مواجه شد.
            </td></tr>`;
    }
}

// نمایش محصولات در جدول
function renderProducts() {
    const table = document.getElementById("product-table");

    const search = document
        .getElementById("search-input")
        .value.trim()
        .toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search) ||
        (product.category || "").toLowerCase().includes(search)
    );

    if (filteredProducts.length === 0) {
        table.innerHTML =
            `<tr><td colspan="7" class="empty-message">
                محصولی پیدا نشد.
            </td></tr>`;
        return;
    }

    table.innerHTML = filteredProducts.map(product => {

        let status = "موجود";
        let statusClass = "in-stock";

        if (product.stock === 0) {
            status = "ناموجود";
            statusClass = "out-stock";
        } else if (product.stock <= 5) {
            status = "موجودی کم";
            statusClass = "low-stock";
        }

        return `
            <tr>
                <td>${formatNumber(product.id)}</td>

                <td>
                    <strong>${escapeHTML(product.name)}</strong>
                </td>

                <td>
                    ${escapeHTML(product.category || "بدون دسته‌بندی")}
                </td>

                <td>${priceFormatter.format(product.price)}</td>

                <td>${formatNumber(product.stock)}</td>

                <td>
                    <span class="status ${statusClass}">
                        ${status}
                    </span>
                </td>

                <td>
                    <button class="delete-btn"
                        onclick="deleteProduct(${product.id})">
                        حذف
                    </button>
                </td>
            </tr>
        `;

    }).join("");
}

// محاسبه آمار داشبورد
function updateStatistics() {

    const totalProducts = products.length;

    const totalStock = products.reduce(
        (sum, product) => sum + product.stock, 0
    );

    const inventoryValue = products.reduce(
        (sum, product) => sum + product.price * product.stock, 0
    );

    const outOfStock = products.filter(
        product => product.stock === 0
    ).length;

    document.getElementById("total-products").textContent =
        formatNumber(totalProducts);

    document.getElementById("total-stock").textContent =
        formatNumber(totalStock);

    document.getElementById("inventory-value").textContent =
        priceFormatter.format(inventoryValue);

    document.getElementById("out-of-stock").textContent =
        formatNumber(outOfStock);
}

// مدیریت پنجره افزودن محصول
const modal = document.getElementById("product-modal");

document.getElementById("open-modal").addEventListener("click", () => {
    modal.classList.add("show");
});

document.getElementById("close-modal").addEventListener("click", () => {
    modal.classList.remove("show");
});

// افزودن محصول جدید
document.getElementById("product-form").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const message = document.getElementById("form-message");

        const product = {
            name: document.getElementById("product-name").value.trim(),
            category: document.getElementById("product-category").value.trim() || null,
            price: Number(document.getElementById("product-price").value),
            stock: Number(document.getElementById("product-stock").value)
        };

        if (
            !product.name ||
            !Number.isFinite(product.price) ||
            product.price <= 0 ||
            !Number.isInteger(product.stock) ||
            product.stock < 0
        ) {
            message.textContent = "لطفاً اطلاعات محصول را به‌درستی وارد کنید.";
            message.style.color = "#fb7185";
            return;
        }

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    response.status === 409
                        ? "محصولی با این نام قبلاً ثبت شده است."
                        : result.detail || "ثبت محصول ناموفق بود."
                );
            }

            message.textContent = "محصول با موفقیت ثبت شد.";
            message.style.color = "#34d399";

            this.reset();

            await loadProducts();

            setTimeout(() => {
                modal.classList.remove("show");
                message.textContent = "";
            }, 700);

        } catch (error) {
            message.textContent = error.message;
            message.style.color = "#fb7185";
        }
    }
);

// حذف محصول
async function deleteProduct(productId) {

    const confirmed = confirm(
        "آیا از حذف این محصول مطمئن هستید؟"
    );

    if (!confirmed) return;

    try {
        const response = await fetch(`${API_URL}/${productId}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.detail || "حذف محصول ناموفق بود.");
        }

        await loadProducts();

    } catch (error) {
        alert(error.message);
    }
}

// جست‌وجوی زنده
document.getElementById("search-input").addEventListener(
    "input",
    renderProducts
);

// راه‌اندازی داشبورد
loadProducts();
